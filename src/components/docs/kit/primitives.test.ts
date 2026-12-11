import { describe, expect, it } from 'vitest';
import { aliasesOf, primitiveRows, primitivesOf } from '@/components/docs/kit/primitives';

const dialog = [
  "import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';",
  "import { Field as FieldPrimitive } from '@base-ui/react/field';",
  "import { mergeProps } from '@base-ui/react/merge-props';",
  'export function DialogPopup() {}',
  'export { DialogPrimitive, DialogBackdrop as DialogOverlay, DialogPopup as DialogContent };',
].join('\n');

const toast = [
  "import { Toast } from '@base-ui/react/toast';",
  'export { Toast as ToastPrimitive };',
].join('\n');

describe('primitivesOf', () => {
  it('lists the Base UI parts the file exports again, not the ones it only uses', () => {
    expect(primitivesOf(dialog)).toEqual([
      { name: 'DialogPrimitive', part: 'Dialog', path: 'dialog' },
    ]);
  });

  it('reads a part exported under a new name', () => {
    expect(primitivesOf(toast)).toEqual([{ name: 'ToastPrimitive', part: 'Toast', path: 'toast' }]);
    expect(aliasesOf(toast)).toEqual([]);
  });
});

describe('aliasesOf', () => {
  it('lists the shadcn names and the parts they stand for', () => {
    expect(aliasesOf(dialog)).toEqual([
      { alias: 'DialogOverlay', name: 'DialogBackdrop' },
      { alias: 'DialogContent', name: 'DialogPopup' },
    ]);
  });
});

describe('primitiveRows', () => {
  it('keeps files with a primitive or an alias, by file name', () => {
    const rows = primitiveRows([
      { file: 'kbd.tsx', code: 'export function Kbd() {}' },
      { file: 'dialog.tsx', code: dialog },
    ]);
    expect(rows.map(({ item }) => item)).toEqual(['dialog']);
  });
});
