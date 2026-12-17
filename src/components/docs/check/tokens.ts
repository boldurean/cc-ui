// Colors for code that changes with every key, such as the example that types and the field people
// paste into. Shiki reads code better, and takes too long to do it on every key.

export type Kind = 'plain' | 'tag' | 'attribute' | 'string' | 'keyword' | 'comment';
export type Token = { at: number; kind: Kind; text: string };

const words =
  'as|async|await|const|default|else|export|from|function|if|import|let|new|null|return|true|false|type|undefined';

const shapes: readonly [Kind, string][] = [
  ['comment', String.raw`\/\/.*|\{?\/\*.*?(?:\*\/\}?|$)`],
  ['string', String.raw`(?<=[=({[,:\s]|^)(?:"[^"]*"|'[^']*'|\`[^\`]*\`)`],
  ['tag', String.raw`(?<=<\/?)[A-Za-z][\w.]*`],
  ['attribute', String.raw`(?<=\s)[A-Za-z][\w-]*(?==["'{])`],
  ['keyword', String.raw`(?<![\w.<\/-])(?:${words})(?![\w-])`],
];
const anyShape = new RegExp(shapes.map(([kind, shape]) => `(?<${kind}>${shape})`).join('|'), 'g');

const kindOf = (groups: Partial<Record<string, string>> = {}): Kind =>
  shapes.map(([kind]) => kind).find((kind) => groups[kind] !== undefined) ?? 'plain';

/** The pieces of one line of code, each with where it starts. Together they are the whole line. */
export const tokensOf = (line: string): readonly Token[] => {
  const found = [...line.matchAll(anyShape)].map((match) => ({
    at: match.index,
    kind: kindOf(match.groups),
    text: match[0],
  }));
  const edges = [...found, { at: line.length, kind: 'plain' as const, text: '' }];

  return edges
    .flatMap((token, index): Token[] => {
      const before = edges[index - 1];
      const from = before ? before.at + before.text.length : 0;
      return [{ at: from, kind: 'plain', text: line.slice(from, token.at) }, token];
    })
    .filter(({ text }) => text !== '');
};
