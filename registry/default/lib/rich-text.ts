// Plain rules for a text with lists, links and bold words. It is stored as JSON, the same that Tiptap
// gives back, so it can be read, counted and drawn without an editor.

export type RichTextMark = { type: string; attrs?: Record<string, unknown> };

export type RichTextNode = {
  type?: string;
  attrs?: Record<string, unknown>;
  marks?: RichTextMark[];
  text?: string;
  content?: RichTextNode[];
};

const blocks = new Set(['paragraph', 'heading', 'codeBlock']);

/** The words alone, one block per line. For a preview, a search or a title. */
export const wordsOf = ({ type = '', attrs, text = '', content = [] }: RichTextNode): string => {
  if (type === 'mention') return `@${String(attrs?.label ?? attrs?.id ?? '')}`;
  if (type === 'hardBreak') return '\n';
  const inside = content.map(wordsOf);
  return text + (blocks.has(type) ? inside.join('') : inside.filter(Boolean).join('\n'));
};

export const isEmptyText = (node: RichTextNode) => wordsOf(node).trim() === '';

const allowed = /^(https?|mailto|tel):/i;
const scheme = /^[a-z][a-z\d+.-]*:/i;
// Only a name with a dot, or localhost, can have a port. So javascript:1/alert(1) is no host.
const hostWithPort = /^(localhost|[a-z\d-]+(\.[a-z\d-]+)+):\d{1,5}([/?#]|$)/i;
// A browser skips these at the start of an address, and finds a script behind them.
const hidden = /[\s\p{Cc}\p{Cf}]/u;
const mail = /^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/;

/** What people typed as a link, as an address that is safe to open. Null when it is none. Only web
 *  pages, mail and phone numbers get through, so a stored text can never run a script. */
export const toHref = (typed: unknown) => {
  if (typeof typed !== 'string') return null;
  const address = typed.trim();
  if (address === '' || hidden.test(address)) return null;
  if (/^[/#]/.test(address)) return address;
  if (scheme.test(address) && !hostWithPort.test(address))
    return allowed.test(address) ? address : null;
  if (mail.test(address)) return `mailto:${address}`;
  return /[.:]/.test(address) && URL.canParse(`https://${address}`) ? `https://${address}` : null;
};
