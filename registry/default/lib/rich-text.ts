export type RichTextMark = { type: string; attrs?: Record<string, unknown> };

export type RichTextNode = {
  type?: string;
  attrs?: Record<string, unknown>;
  marks?: RichTextMark[];
  text?: string;
  content?: RichTextNode[];
};

const blocks = new Set(['paragraph', 'heading', 'codeBlock']);

export const wordsOf = ({ type = '', attrs, text = '', content = [] }: RichTextNode): string => {
  if (type === 'mention') return `@${String(attrs?.label ?? attrs?.id ?? '')}`;
  if (type === 'hardBreak') return '\n';
  const inside = content.map(wordsOf);
  return text + (blocks.has(type) ? inside.join('') : inside.filter(Boolean).join('\n'));
};

export const isEmptyText = (node: RichTextNode) => wordsOf(node).trim() === '';

const safeScheme = /^(https?|mailto|tel):/i;
const anyScheme = /^[a-z][a-z\d+.-]*:/i;
const hostWithPort = /^(localhost|[a-z\d-]+(\.[a-z\d-]+)+):\d{1,5}([/?#]|$)/i;
const hiddenCharacter = /[\s\p{Cc}\p{Cf}]/u;
const mailAddress = /^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/;

export const toHref = (typed: unknown) => {
  if (typeof typed !== 'string') return null;
  const address = typed.trim();
  if (address === '' || hiddenCharacter.test(address)) return null;
  if (/^[/#]/.test(address)) return address;
  if (anyScheme.test(address) && !hostWithPort.test(address))
    return safeScheme.test(address) ? address : null;
  if (mailAddress.test(address)) return `mailto:${address}`;
  return /[.:]/.test(address) && URL.canParse(`https://${address}`) ? `https://${address}` : null;
};
