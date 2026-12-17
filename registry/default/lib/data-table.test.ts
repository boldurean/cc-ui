import { describe, expect, it } from 'vitest';
import { choicesOf, countWords, filterWords, rangeOf, toggled } from './data-table';

describe('rangeOf', () => {
  it('counts from 1, and stops at the last row', () => {
    expect(rangeOf({ pageIndex: 0, pageSize: 8, found: 214 })).toEqual({ from: 1, to: 8 });
    expect(rangeOf({ pageIndex: 26, pageSize: 8, found: 214 })).toEqual({ from: 209, to: 214 });
  });

  it('says 0 when nothing fits', () => {
    expect(rangeOf({ pageIndex: 0, pageSize: 8, found: 0 })).toEqual({ from: 0, to: 0 });
  });

  it('takes one page for all rows', () => {
    expect(rangeOf({ pageIndex: 0, pageSize: Number.MAX_SAFE_INTEGER, found: 4 })).toEqual({
      from: 1,
      to: 4,
    });
  });
});

describe('countWords', () => {
  it('tells the rows of a page', () => {
    expect(countWords({ from: 1, to: 8, found: 2140, total: 2140, noun: 'parts' })).toBe(
      '1 to 8 of 2,140 parts'
    );
  });

  it('tells how many a filter left', () => {
    expect(countWords({ from: 1, to: 5, found: 5, total: 25, noun: 'tickets' })).toBe(
      '5 of 25 tickets'
    );
    expect(countWords({ from: 0, to: 0, found: 0, total: 25, noun: 'tickets' })).toBe(
      '0 of 25 tickets'
    );
  });

  it('tells only the number when all rows are there', () => {
    expect(countWords({ from: 1, to: 4, found: 4, total: 4, noun: 'servers' })).toBe('4 servers');
  });
});

describe('the choices of a filter', () => {
  const counts = new Map<unknown, number>([
    ['Urgent', 2],
    ['High', 3],
  ]);

  it('stand from A to Z, with how many rows each has', () => {
    expect(choicesOf(counts)).toEqual([
      { value: 'High', count: 3 },
      { value: 'Urgent', count: 2 },
    ]);
  });

  it('keep their own order, and stay when they have no rows', () => {
    expect(choicesOf(counts, ['Urgent', 'High', 'Low'])).toEqual([
      { value: 'Urgent', count: 2 },
      { value: 'High', count: 3 },
      { value: 'Low', count: 0 },
    ]);
  });

  it('go on and off', () => {
    expect(toggled(['High'], 'Urgent', true)).toEqual(['High', 'Urgent']);
    expect(toggled(['High', 'Urgent'], 'High', false)).toEqual(['Urgent']);
  });

  it('are named up to two, then counted', () => {
    expect(filterWords(['Urgent', 'High'], 4)).toBe('Urgent, High');
    expect(filterWords(['Urgent', 'High', 'Low'], 4)).toBe('3 of 4');
  });
});
