import { describe, expect, it } from 'vitest';
import {
  componentEntry,
  exportsOf,
  foundationsIndex,
  frontmatter,
  installItem,
} from './skill-index.js';

describe('frontmatter', () => {
  it('reads the title and the description', () => {
    expect(frontmatter('---\ntitle: Button\ndescription: Starts an action.\n---\n\nBody')).toEqual({
      title: 'Button',
      description: 'Starts an action.',
    });
  });
});

describe('installItem', () => {
  it('reads the item of the Install tag', () => {
    expect(installItem('<Install item="loader" dependencies={[]} />')).toBe('loader');
    expect(installItem('No install here.')).toBeUndefined();
  });
});

describe('exportsOf', () => {
  it('lists functions, constants and re-exports, without types', () => {
    const source = [
      'export const Dialog: typeof Root = Root;',
      'export function DialogPopup() {}',
      'export type DialogProps = {};',
      'export { DialogPrimitive, DialogPopup as DialogContent, type Hidden };',
    ].join('\n');
    expect(exportsOf(source)).toEqual([
      'Dialog',
      'DialogPopup',
      'DialogPrimitive',
      'DialogContent',
    ]);
  });
});

describe('componentEntry', () => {
  it('writes the docs link, the install command and the import', () => {
    expect(
      componentEntry({
        title: 'Button',
        description: 'Starts an action.',
        slug: 'button',
        item: 'button',
        module: 'button',
        names: ['Button', 'buttonVariants'],
        siteUrl: 'https://cc-ui.dev',
      })
    ).toBe(
      [
        '## Button',
        '',
        'Starts an action.',
        '',
        '- Docs: https://cc-ui.dev/docs/button.md',
        '- Install: `npx shadcn@latest add https://cc-ui.dev/r/button.json`',
        "- Import: `import { Button, buttonVariants } from '@/components/ui/button'`",
      ].join('\n')
    );
  });

  it('says that a page without an item has nothing of its own to install', () => {
    const entry = componentEntry({
      title: 'Date picker',
      description: 'A pattern.',
      slug: 'date-picker',
      item: undefined,
      module: undefined,
      names: [],
      siteUrl: 'https://cc-ui.dev',
    });
    expect(entry).toContain('Install: nothing of its own.');
    expect(entry).not.toContain('Import');
  });
});

describe('foundationsIndex', () => {
  it('links every page with its description', () => {
    expect(
      foundationsIndex(
        [{ title: 'Colors', description: 'One job each.', slug: 'colors' }],
        'https://cc-ui.dev'
      )
    ).toContain('- [Colors](https://cc-ui.dev/docs/colors.md): One job each.');
  });
});
