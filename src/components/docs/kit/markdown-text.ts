export const cell = (text: string) =>
  text
    .replace(/\s*\n\s*/g, ' ')
    .replaceAll('|', '\\|')
    .trim();

export const table = (headers: readonly string[], rows: readonly (readonly string[])[]) =>
  [
    `| ${headers.map(cell).join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
  ].join('\n');

const fenceFor = (code: string) =>
  '`'.repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map(([run]) => run.length + 1)));

export const fence = (code: string, lang = 'tsx', title?: string) => {
  const marks = fenceFor(code);
  const body = `${marks}${lang}\n${code.trimEnd()}\n${marks}`;
  return title ? `\`${title}\`\n\n${body}` : body;
};

export const blocks = (...parts: readonly string[]) =>
  `\n${parts.filter((part) => part.trim().length > 0).join('\n\n')}\n\n`;

export const absoluteLinks = (text: string, siteUrl: string) =>
  text.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${siteUrl}${path})`);

export const withoutHeadingIds = (text: string) =>
  text.replace(/^(#{1,6} .*?) \[#[\w-]+\]$/gm, '$1');

export const quote = (text: string) =>
  text
    .split('\n')
    .map((line) => (line.length > 0 ? `> ${line}` : '>'))
    .join('\n');

export const verdictBody = (body: string) => {
  if (body.includes('```')) return body;
  return body.startsWith('<') ? fence(body) : quote(body);
};
