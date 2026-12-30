import { describe, expect, it } from 'vitest';
import {
  areaOf,
  arrow,
  beat,
  box,
  lineBetween,
  mix,
  morph,
  part,
  runsEvenly,
  shortNumbers,
  slants,
} from '@/drawings/geometry';

const small = { x: 0, y: 0, w: 20, h: 10, r: 2 };
const large = { x: 10, y: 20, w: 40, h: 30, r: 6 };

describe('time', () => {
  it('turns a moment into a share, and never leaves its limits', () => {
    expect([0, 1, 1.5, 2, 9].map((time) => part(time, 1, 2))).toEqual([0, 0, 0.5, 1, 1]);
    expect(mix(32, 36, 0.5)).toBe(34);
  });

  it('starts a beat late and ends it whole', () => {
    expect([1, 1.5, 2].map((time) => beat(time, 1, 1))).toEqual([0, 0.5, 1]);
  });

  it('runs evenly from the start to the end', () => {
    const shares = [0, 0.03, 0.25, 0.5, 0.75, 0.97, 1].map((share) => runsEvenly(share));
    expect(shares).toEqual(shares.toSorted((a, b) => a - b));
    expect([shares.at(0), shares.at(3), shares.at(-1)]).toEqual([0, 0.5, 1]);
  });
});

describe('forms', () => {
  it('turns one box into another', () => {
    expect(morph(small, large, 0)).toEqual(small);
    expect(morph(small, large, 0.5)).toEqual({ x: 5, y: 10, w: 30, h: 20, r: 4 });
    expect(morph(small, large, 1)).toEqual(large);
  });

  it('closes a box', () => {
    expect(box(small)).toMatch(/^M2 0h16.*z$/);
  });

  it('leaves a gap at both ends of a line, and draws none in a gap', () => {
    expect(lineBetween({ x: 0, y: 0 }, { x: 100, y: 0 }, 10, 20)).toBe('M10 0L80 0');
    expect(lineBetween({ x: 0, y: 0 }, { x: 15, y: 0 }, 10)).toBe('');
  });

  it('points an arrow where it goes', () => {
    expect(shortNumbers(arrow({ x: 10, y: 0 }, 0, 6))).toBe('M5.76 -4.24L10 0L5.76 4.24');
  });

  it('covers a whole area with slants', () => {
    const lines = slants(areaOf({ x: 0, y: 0, w: 24, h: 12 }), 12).match(/M/g);
    expect(lines?.length).toBe(3);
  });

  it('keeps two digits, so the page stays small', () => {
    expect(shortNumbers('M0.12345 10L-3.99999 1.5')).toBe('M0.12 10L-4 1.5');
  });
});
