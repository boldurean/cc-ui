import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Chrome treats all :has() rules of a page as one: what one of them may restyle, a change to any of
// them restyles. One rule that ends in "every element" makes that the whole page, and then any
// element that comes or goes costs a hundred milliseconds and more. So a rule that looks inside with
// :has() and styles something below has to end in a class or a tag. Measured in Chrome on the guide
// of Button, 17 December 2026.
const folder = new URL('../registry/default/ui/', import.meta.url);
const files = readdirSync(folder).filter((file) => file.endsWith('.tsx'));
const wordsIn = (text: string) => text.split(/[\s'"`]+/);

const isWide = (word: string) =>
  [
    // has-data-[size=sm]:*:min-h-6 and not-has-[button]:**:[svg]:opacity-80
    /(?:^|:)(?:not-)?(?:group-|peer-)?has-.*:\*{1,2}:/,
    // not-in-[[data-slot=card-header]:has(>p)]:h-5
    /(?:^|:)not-in-\[.*:has\(/,
    // [:has(>[data-slot=indicator])>&]:shadow-none, which Chrome tries on every element
    /(?:^|:)\[:has\(.*&\]/,
    // [&:has(button)_*]:p-0, [&:has(button)>[data-slot=input]]:p-0
    /(?:^|:)\[&.*:has\(.*\)[_>](?:\*|\[data-slot[^\]]*\])\]/,
  ].some((shape) => shape.test(word));

describe('isWide', () => {
  it.each([
    'has-data-[size=sm]:*:min-h-6',
    "not-has-[button]:**:[svg:not([class*='opacity-'])]:opacity-80",
    'sm:has-disabled:**:data-[slot=otp-field-input]:shadow-none',
    'not-in-[[data-slot=card-header]:has(>[data-slot=card-description])]:h-5',
    '[:has(>[data-slot=segmented-control-indicator]:not([hidden]))>&]:shadow-none!',
    '[&:has(button)>[data-slot=input]]:pe-7',
  ])('finds %s', (word) => expect(isWide(word)).toBe(true));

  it.each([
    'has-data-[size=sm]:min-h-6',
    'has-data-[size=sm]:[--chip-height:--spacing(6)]',
    '[&:has([data-align=inline-end])_input]:pe-2',
    "[&:not(:has(button))_svg:not([class*='opacity-'])]:opacity-80",
    'in-[[data-slot=card-header]:has(>[data-slot=card-description])]:h-auto',
    'group-has-[>[data-slot=segmented-control-indicator]]/segmented-control:shadow-none!',
    '*:min-h-(--chip-height)',
  ])('leaves %s', (word) => expect(isWide(word)).toBe(false));
});

describe.each(files)('%s', (file) => {
  it('has no :has() rule that ends in every element', () => {
    expect(wordsIn(readFileSync(new URL(file, folder), 'utf8')).filter(isWide)).toEqual([]);
  });
});
