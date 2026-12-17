import { describe, expect, it } from 'vitest';
import { filesToGet, nextReleases, toReleases, withoutLost } from './keep-old-files.js';

describe('the files of earlier releases', () => {
  it('asks for each file once, and only for those the new release does not have', () => {
    const releases = [
      ['index-3.js', 'button-1.js'],
      ['index-2.js', 'button-1.js'],
      ['index-1.js', 'index-2.js'],
    ];
    expect(filesToGet(releases)).toEqual(['index-2.js', 'index-1.js']);
  });

  it('puts the new release first and forgets the oldest of ten', () => {
    const earlier = Array.from({ length: 10 }, (_, index) => [`index-${10 - index}.js`]);
    const releases = nextReleases(['index-11.js'], earlier);
    expect(releases).toHaveLength(10);
    expect(releases.at(0)).toEqual(['index-11.js']);
    expect(releases.at(-1)).toEqual(['index-2.js']);
  });

  it('lets only plain file names through', () => {
    expect(toReleases([['a-1.js', '../worker.js', '.env', 'x/y.js', 7], 'b.js'])).toEqual([
      ['a-1.js'],
    ]);
    expect(toReleases({ error: 'gone' })).toEqual([]);
  });

  it('leaves files out that did not come', () => {
    expect(withoutLost([['a.js'], ['b.js', 'c.js']], ['b.js'])).toEqual([['a.js'], ['c.js']]);
  });
});
