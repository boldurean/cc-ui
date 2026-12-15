import { describe, expect, it } from 'vitest';
import { mayReload } from '@/lib/new-build';

describe('a file of an old build is gone', () => {
  it('reloads the first time', () => {
    expect(mayReload(null, 1_000_000)).toBe(true);
  });

  it('does not reload again right after, so a missing file never loops', () => {
    expect(mayReload('1000000', 1_002_000)).toBe(false);
  });

  it('reloads again for a later release', () => {
    expect(mayReload('1000000', 1_060_000)).toBe(true);
  });
});
