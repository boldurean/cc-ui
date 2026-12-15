import { describe, expect, it } from 'vitest';
import { firstVisit, missingFrom, toLastRead, visit } from './last-read';

const minute = 60_000;
const day = 24 * 60 * minute;

describe('visit', () => {
  it('has no news for someone here for the first time', () => {
    const last = visit(firstVisit(['a'], 0), ['a'], minute);
    expect(missingFrom(last.before, ['a'])).toEqual([]);
  });

  it('marks what came out since the last visit, and counts it as seen', () => {
    const last = visit(firstVisit(['a'], 0), ['b', 'a'], day);
    expect(missingFrom(last.before, ['b', 'a'])).toEqual(['b']);
    expect(missingFrom(last.seen, ['b', 'a'])).toEqual([]);
    expect(last.beforeAt).toBe(0);
  });

  it('keeps the marks when the page is opened again within the hour', () => {
    const last = visit(visit(firstVisit(['a'], 0), ['b', 'a'], day), ['b', 'a'], day + minute);
    expect(missingFrom(last.before, ['b', 'a'])).toEqual(['b']);
    expect(last.beforeAt).toBe(0);
  });

  it('clears the marks on the next visit', () => {
    const last = visit(visit(firstVisit(['a'], 0), ['b', 'a'], day), ['b', 'a'], 2 * day);
    expect(missingFrom(last.before, ['b', 'a'])).toEqual([]);
  });

  it('marks only the newest when something comes out during a visit', () => {
    const ids = ['c', 'b', 'a'];
    const last = visit(visit(firstVisit(['a'], 0), ['b', 'a'], day), ids, day + minute);
    expect(missingFrom(last.before, ids)).toEqual(['c']);
  });

  it('remembers newer changes when an old tab opens the page', () => {
    const last = visit(visit(firstVisit(['a'], 0), ['b', 'a'], day), ['a'], 2 * day);
    expect(missingFrom(last.seen, ['b', 'a'])).toEqual([]);
  });
});

describe('toLastRead', () => {
  it('reads what visit wrote', () => {
    const last = firstVisit(['a'], 5);
    expect(toLastRead(JSON.stringify(last))).toEqual(last);
  });

  it('drops anything else', () => {
    expect([null, '', 'x', '1', '{}', '{"seen":[1],"before":[],"at":1}'].map(toLastRead)).toEqual([
      null,
      null,
      null,
      null,
      null,
      null,
    ]);
  });
});
