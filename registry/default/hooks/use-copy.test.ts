import { afterEach, describe, expect, it, vi } from 'vitest';
import { writeToClipboard } from './use-copy';

const withClipboard = (clipboard: object | undefined) => vi.stubGlobal('navigator', { clipboard });

afterEach(() => vi.unstubAllGlobals());

describe('copying', () => {
  it('puts words into the clipboard and says that it worked', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    withClipboard({ writeText });
    expect(await writeToClipboard('SN-4471-2096')).toBe(true);
    expect(writeText).toHaveBeenCalledWith('SN-4471-2096');
  });

  it('puts a picture into the clipboard', async () => {
    const write = vi.fn(() => Promise.resolve());
    const picture = { types: ['image/png'] } as unknown as ClipboardItem;
    withClipboard({ write });
    expect(await writeToClipboard(picture)).toBe(true);
    expect(write).toHaveBeenCalledWith([picture]);
  });

  it('says that it did not work when the browser refuses', async () => {
    withClipboard({ writeText: () => Promise.reject(new Error('not allowed')) });
    expect(await writeToClipboard('SN-4471-2096')).toBe(false);
  });

  it('says that it did not work on a page without https, where there is no clipboard', async () => {
    withClipboard(undefined);
    expect(await writeToClipboard('SN-4471-2096')).toBe(false);
  });
});
