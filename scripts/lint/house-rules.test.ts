import { expect, it } from 'vitest';
import { mayStay } from './house-rules.js';

it.each([
  ' oxlint-disable-next-line react/no-danger',
  ' @ts-expect-error the types are behind',
  ' https://bugs.webkit.org/show_bug.cgi?id=1',
  ' Copyright (c) 2026',
])('lets%s stay', (words) => {
  expect(mayStay(words)).toBe(true);
});

it.each([' This sets the cookie', ' Helper to toggle the sidebar', '* The size of the box. '])(
  'sends%s into a name or a test',
  (words) => {
    expect(mayStay(words)).toBe(false);
  }
);
