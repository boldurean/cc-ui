// Plain Markdown pieces for the agent-facing pages (/docs/*.md, llms-full.txt). Pure text in,
// text out, so the Markdown form of every docs tag is built and tested the same way.

// A table cell is one line: newlines fold into spaces and pipes are escaped.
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

// A fence longer than any run of backticks inside the code, so the code can never close it.
const fenceFor = (code: string) =>
  '`'.repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map(([run]) => run.length + 1)));

export const fence = (code: string, lang = 'tsx', title?: string) => {
  const marks = fenceFor(code);
  const body = `${marks}${lang}\n${code.trimEnd()}\n${marks}`;
  return title ? `\`${title}\`\n\n${body}` : body;
};

// Blocks are separated by a blank line, empty ones left out.
export const blocks = (...parts: readonly string[]) =>
  `\n${parts.filter((part) => part.trim().length > 0).join('\n\n')}\n\n`;

// Links inside the docs become full addresses, so an agent can follow them from a .md page.
export const absoluteLinks = (text: string, siteUrl: string) =>
  text.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${siteUrl}${path})`);

// Fumadocs writes heading anchors as "## Title [#title]". Agents read plain headings better.
export const withoutHeadingIds = (text: string) =>
  text.replace(/^(#{1,6} .*?) \[#[\w-]+\]$/gm, '$1');

export const quote = (text: string) =>
  text
    .split('\n')
    .map((line) => (line.length > 0 ? `> ${line}` : '>'))
    .join('\n');

// What a Do or a Don't holds: an example already set as code stays as it is, live UI that came out
// as JSX goes in a code block, and words are quoted.
export const verdictBody = (body: string) => {
  if (body.includes('```')) return body;
  return body.startsWith('<') ? fence(body) : quote(body);
};
