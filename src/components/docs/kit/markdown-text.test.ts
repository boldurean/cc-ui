import { describe, expect, it } from 'vitest';
import {
  absoluteLinks,
  blocks,
  cell,
  fence,
  table,
  verdictBody,
  withoutHeadingIds,
} from '@/components/docs/kit/markdown-text';

describe('cell', () => {
  it('keeps a cell on one line and escapes pipes', () => {
    expect(cell('A union:\n  "a" | "b"  ')).toBe('A union: "a" \\| "b"');
  });
});

describe('table', () => {
  it('writes a header, a divider and one line per row', () => {
    expect(table(['Prop', 'Type'], [['size', '"sm" | "lg"']])).toBe(
      ['| Prop | Type |', '| --- | --- |', '| size | "sm" \\| "lg" |'].join('\n')
    );
  });
});

describe('fence', () => {
  it('wraps code in a fence with its language and an optional title', () => {
    expect(fence('<Button />\n')).toBe('```tsx\n<Button />\n```');
    expect(fence('npm i', 'bash', 'install.sh')).toBe('`install.sh`\n\n```bash\nnpm i\n```');
  });

  it('uses a longer fence when the code holds backticks', () => {
    expect(fence('const md = ```;', 'ts')).toBe('````ts\nconst md = ```;\n````');
  });
});

describe('blocks', () => {
  it('joins blocks with blank lines and drops empty ones', () => {
    expect(blocks('**Do**', '', 'text')).toBe('\n**Do**\n\ntext\n\n');
  });
});

describe('absoluteLinks', () => {
  it('turns site paths into full addresses and leaves other links alone', () => {
    expect(
      absoluteLinks(
        'See [Tooltip](/docs/tooltip) and [MDN](https://developer.mozilla.org).',
        'https://cc-ui.dev'
      )
    ).toBe(
      'See [Tooltip](https://cc-ui.dev/docs/tooltip) and [MDN](https://developer.mozilla.org).'
    );
  });
});

describe('withoutHeadingIds', () => {
  it('drops the anchor after a heading and nothing else', () => {
    expect(withoutHeadingIds('## Best practices [#best-practices]\nSee [#best-practices].')).toBe(
      '## Best practices\nSee [#best-practices].'
    );
  });
});

describe('verdictBody', () => {
  it('keeps code, fences JSX and quotes words', () => {
    const example = '`a.tsx`\n\n```tsx\n<A />\n```';
    expect(verdictBody(example)).toBe(example);
    expect(verdictBody('<Button>Save</Button>')).toBe('```tsx\n<Button>Save</Button>\n```');
    expect(verdictBody('Saved.\n\nUndo')).toBe('> Saved.\n>\n> Undo');
  });
});
