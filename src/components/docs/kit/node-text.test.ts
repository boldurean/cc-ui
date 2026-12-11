import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { nodeText } from '@/components/docs/kit/node-text';

describe('nodeText', () => {
  it('joins the text of nested elements and drops the rest', () => {
    const line = (text: string) => createElement('span', { className: 'line' }, text);
    const code = createElement('code', null, [
      line('npx skills'),
      '\n',
      line(' add cc-ui'),
      null,
      false,
    ]);
    expect(nodeText(code)).toBe('npx skills\n add cc-ui');
  });

  it('reads numbers', () => {
    expect(nodeText(createElement('span', null, 42))).toBe('42');
  });
});
