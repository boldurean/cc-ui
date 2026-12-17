import { describe, expect, it } from 'vitest';
import { fileKind, fileSize, isAccepted, sortFiles } from './files';

const file = (name: string, size = 10, type = '') => new File(['x'.repeat(size)], name, { type });
const names = (files: readonly File[]) => files.map(({ name }) => name);

describe('isAccepted', () => {
  it.each([
    ['Plan.PDF', '', '.pdf', true],
    ['Rack.jpg', 'image/jpeg', 'image/*', true],
    ['Note.pdf', 'application/pdf', 'image/*, application/pdf', true],
    ['Walk.mov', 'video/quicktime', 'image/*,.pdf', false],
    ['Anything', '', '', true],
    ['Anything', '', '*/*', true],
  ])('%s of type "%s" against "%s"', (name, type, accept, expected) => {
    expect(isAccepted({ name, type }, accept)).toBe(expected);
  });
});

describe('sortFiles', () => {
  it('gives each file that does not fit a reason', () => {
    const files = [file('a.pdf'), file('b.mov'), file('c.pdf', 50), file('d.pdf'), file('e.pdf')];
    const { fit, refused } = sortFiles(files, { accept: '.pdf', maxFiles: 2, maxSize: 20 });
    expect(names(fit)).toEqual(['a.pdf', 'd.pdf']);
    expect(refused.map((one) => [one.file.name, one.reason])).toEqual([
      ['b.mov', 'type'],
      ['c.pdf', 'size'],
      ['e.pdf', 'count'],
    ]);
  });

  it('takes nothing when there is no room left', () => {
    expect(sortFiles([file('a.pdf')], { maxFiles: -1 }).fit).toEqual([]);
  });

  it('takes everything without rules', () => {
    expect(sortFiles([file('a.pdf'), file('b')]).refused).toEqual([]);
  });
});

describe('fileSize', () => {
  it.each([
    [0, '0 B'],
    [840_000, '840 KB'],
    [1_240_000, '1.2 MB'],
    [10_000_000, '10 MB'],
    [7_600_000_000, '7.6 GB'],
  ])('%i bytes is %s', (bytes, expected) => {
    expect(fileSize(bytes)).toBe(expected);
  });

  it('writes the number the way of the reader', () => {
    expect(fileSize(1_240_000, 'de')).toBe('1,2 MB');
  });
});

describe('fileKind', () => {
  it.each([
    ['Order PO-48213.pdf', 'pdf', 'PDF'],
    ['Parts list.XLSX', 'sheet', 'XLSX'],
    ['server-image-24.10.zip', 'archive', 'ZIP'],
    ['Rack.jpeg', 'image', 'JPEG'],
    ['switch-a4.log', 'other', 'LOG'],
    ['README', 'other', 'FILE'],
  ])('%s is %s, written %s', (name, kind, label) => {
    expect(fileKind(name)).toEqual({ kind, label });
  });
});
