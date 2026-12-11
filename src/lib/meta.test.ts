import { describe, expect, it } from 'vitest';
import { movedHostUrl } from '@/lib/meta';

describe('movedHostUrl', () => {
  it('sends an old address to the same page on cc-ui.dev', () => {
    expect(movedHostUrl('https://ui.boldurean.com/docs/button?tab=code')).toBe(
      'https://cc-ui.dev/docs/button?tab=code'
    );
    expect(movedHostUrl('https://ui.boldurean.com/')).toBe('https://cc-ui.dev/');
  });

  it('leaves the site itself and other hosts alone', () => {
    expect(movedHostUrl('https://cc-ui.dev/docs')).toBeUndefined();
    expect(movedHostUrl('http://localhost:3000/docs')).toBeUndefined();
  });
});
