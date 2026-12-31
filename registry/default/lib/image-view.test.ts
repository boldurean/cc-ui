import { describe, expect, it } from 'vitest';
import {
  flightFrom,
  formatNobodyShows,
  goalOf,
  groundUnder,
  isLargest,
  isPulledAway,
  isZoomed,
  keepInView,
  largerStep,
  moveBy,
  partInView,
  percentOf,
  pinchBy,
  placeOf,
  slideTowards,
  smallerStep,
  wayOfSwipe,
  wholePicture,
  zoomAround,
} from './image-view';

const room = { picture: { height: 400, width: 600 }, stage: { height: 400, width: 800 } };
const middle = { x: 0, y: 0 };

describe('a zoomed picture', () => {
  it('keeps the point under the pointer where it is', () => {
    const point = { x: 100, y: -50 };
    const view = zoomAround(wholePicture, 3, point, room);
    const spot = { x: (point.x - view.x) / view.zoom, y: (point.y - view.y) / view.zoom };
    expect(spot).toEqual(point);
  });

  it('never leaves a gap between its edge and the edge of the stage', () => {
    const view = zoomAround(wholePicture, 2, middle, room);
    expect(moveBy(view, { x: 9999, y: 9999 }, room)).toEqual({ x: 200, y: 200, zoom: 2 });
    expect(moveBy(view, { x: -9999, y: -9999 }, room)).toEqual({ x: -200, y: -200, zoom: 2 });
  });

  it('stays in the middle on the side where it is smaller than the stage', () => {
    expect(keepInView({ x: 50, y: 50, zoom: 1.2 }, room)).toEqual({ x: 0, y: 40, zoom: 1.2 });
  });

  it('goes back to the middle when people zoom all the way out', () => {
    const view = zoomAround(wholePicture, 4, { x: 200, y: 100 }, room);
    const whole = zoomAround(view, 1, { x: -200, y: 0 }, room);
    expect([Math.abs(whole.x), Math.abs(whole.y), whole.zoom]).toEqual([0, 0, 1]);
  });

  it('never gets smaller than the whole picture or larger than six times', () => {
    expect(zoomAround(wholePicture, 0.2, middle, room).zoom).toBe(1);
    expect(zoomAround(wholePicture, 40, middle, room).zoom).toBe(6);
  });
});

describe('the buttons for the zoom', () => {
  it.each([
    [1, 1.5],
    [1.7, 2],
    [2.5, 3],
    [6, 6],
  ])('go from %s up to %s', (zoom, larger) => expect(largerStep(zoom)).toBe(larger));

  it.each([
    [6, 4],
    [2.2, 2],
    [1.5, 1],
    [1, 1],
  ])('go from %s down to %s', (zoom, smaller) => expect(smallerStep(zoom)).toBe(smaller));

  it('know when there is nothing left to do', () => {
    expect(isZoomed(wholePicture)).toBe(false);
    expect(isZoomed({ ...wholePicture, zoom: 1.5 })).toBe(true);
    expect(isLargest({ ...wholePicture, zoom: 6 })).toBe(true);
  });

  it('write a round number', () => {
    expect(percentOf({ ...wholePicture, zoom: 1.4999 })).toBe('150%');
  });
});

describe('two fingers', () => {
  const close = { one: { x: -50, y: 0 }, other: { x: 50, y: 0 } };
  const apart = { one: { x: -100, y: 0 }, other: { x: 100, y: 0 } };

  it('zoom by as much as they move apart', () => {
    expect(pinchBy(wholePicture, close, apart, room).zoom).toBe(2);
    expect(pinchBy({ ...wholePicture, zoom: 4 }, apart, close, room).zoom).toBe(2);
  });

  it('take the picture with them when they move together', () => {
    const moved = { one: { x: -20, y: 30 }, other: { x: 80, y: 30 } };
    expect(pinchBy({ ...wholePicture, zoom: 3 }, close, moved, room)).toEqual({
      x: 30,
      y: 30,
      zoom: 3,
    });
  });

  it('end in the middle when they open around it, although a browser reports one after the other', () => {
    const half = { one: apart.one, other: close.other };
    const first = pinchBy(wholePicture, close, half, room);
    const both = pinchBy(first, half, apart, room);
    expect(both.x).toBeCloseTo(0);
    expect(both.zoom).toBe(2);
  });

  it('do no harm when both are in one spot', () => {
    const spot = { one: { x: 5, y: 5 }, other: { x: 5, y: 5 } };
    expect(pinchBy(wholePicture, spot, spot, room).zoom).toBe(1);
  });
});

describe('the small map', () => {
  const square = { picture: { height: 400, width: 400 }, stage: { height: 400, width: 400 } };

  it('marks a quarter of the picture at 200%, in the middle at first', () => {
    expect(partInView({ x: 0, y: 0, zoom: 2 }, square)).toEqual({
      height: '50%',
      left: '25%',
      top: '25%',
      width: '50%',
    });
  });

  it('follows people into the lower right corner', () => {
    const corner = moveBy({ x: 0, y: 0, zoom: 2 }, { x: -999, y: -999 }, square);
    expect(partInView(corner, square)).toMatchObject({ left: '50%', top: '50%' });
  });

  it('marks the whole width when the picture is narrower than the stage', () => {
    expect(partInView({ x: 0, y: 0, zoom: 1.2 }, room)).toMatchObject({
      left: '0%',
      width: '100%',
    });
  });
});

describe('a swipe', () => {
  it.each([
    ['a long one to the left', { x: -120, y: 10 }, 900, 'next'],
    ['a long one to the right', { x: 120, y: 10 }, 900, 'previous'],
    ['a short and quick one', { x: -40, y: 5 }, 60, 'next'],
    ['a short and slow one', { x: -40, y: 5 }, 600, undefined],
    ['one that goes down', { x: -80, y: 200 }, 100, undefined],
    ['a tap that trembles', { x: -4, y: 1 }, 5, undefined],
  ])('%s', (_name, way, time, answer) => expect(wayOfSwipe(way, time)).toBe(answer));
});

describe('a finger on one of several pictures', () => {
  it.each([
    ['sideways it turns', { x: 12, y: 5 }, true, 'turn'],
    ['down it pulls the picture away', { x: 5, y: 12 }, true, 'pull'],
    ['a single picture is always pulled', { x: 12, y: 5 }, false, 'pull'],
  ])('%s', (_name, by, canTurn, answer) => expect(goalOf(by, canTurn)).toBe(answer));

  it('takes the neighbor along, and slips a little where there is none', () => {
    expect(slideTowards(-90, { next: 'b.jpg' })).toBe(-90);
    expect(slideTowards(90, { next: 'b.jpg' })).toBe(30);
    expect(slideTowards(90, { previous: 'a.jpg' })).toBe(90);
  });
});

describe('a pull', () => {
  it.each([
    ['a long one down', { x: 0, y: 90 }, 900, true],
    ['a long one up', { x: 10, y: -90 }, 900, true],
    ['a short and quick one', { x: 0, y: 40 }, 60, true],
    ['a short and slow one', { x: 0, y: 40 }, 600, false],
    ['a press that trembles', { x: 2, y: 3 }, 5, false],
  ])('%s', (_name, way, time, answer) => expect(isPulledAway(way, time)).toBe(answer));

  it('lets the page shine through, but never takes the ground away', () => {
    expect(groundUnder({ x: 0, y: 0 })).toBe(1);
    expect(groundUnder({ x: 0, y: 100 })).toBe(0.75);
    expect(groundUnder({ x: 0, y: 4000 })).toBe(0.4);
  });
});

describe('the flight from the small picture', () => {
  const large = { height: 400, width: 800, x: 100, y: 100 };

  it('starts where the small one lies', () => {
    const small = { height: 100, isWhole: false, radius: 10, width: 200, x: 0, y: 0 };
    expect(flightFrom(small, large)).toEqual({
      clip: { radius: 40, x: 0, y: 0 },
      move: { x: -400, y: -250 },
      scale: 0.25,
    });
  });

  it('starts with the cut of a square one, so nothing jumps', () => {
    const small = { height: 100, isWhole: false, radius: 10, width: 100, x: 0, y: 0 };
    expect(flightFrom(small, large)).toMatchObject({
      clip: { radius: 40, x: 200, y: 0 },
      scale: 0.25,
    });
  });

  it('cuts nothing off when the small one shows the whole picture', () => {
    const small = { height: 100, isWhole: true, radius: 0, width: 100, x: 0, y: 0 };
    expect(flightFrom(small, large)).toMatchObject({
      clip: { radius: 0, x: 0, y: 0 },
      scale: 0.125,
    });
  });
});

describe('the place in the row', () => {
  const images = [{ src: 'a' }, { src: 'b' }, { src: 'c' }];

  it('knows both neighbors', () => {
    expect(placeOf(images, 'b')).toEqual({
      count: 3,
      image: { src: 'b' },
      next: { src: 'c' },
      number: 2,
      previous: { src: 'a' },
    });
  });

  it('ends at the first and at the last one', () => {
    expect(placeOf(images, 'a').previous).toBeUndefined();
    expect(placeOf(images, 'c').next).toBeUndefined();
  });

  it('starts at the first one when the asked one is not there', () => {
    expect(placeOf(images, 'gone')).toMatchObject({ image: { src: 'a' }, next: { src: 'b' } });
    expect(placeOf(images, 'gone').number).toBe(1);
  });

  it('is empty without images', () => {
    expect(placeOf([], 'a').image).toBeUndefined();
  });
});

describe('formats that most browsers do not show', () => {
  it('are named, so the message can say which one it is', () => {
    expect(formatNobodyShows('IMG 2041.heic')).toBe('HEIC');
    expect(formatNobodyShows('Scan.TIF')).toBe('TIF');
    expect(formatNobodyShows('Disk 7.jpg')).toBeUndefined();
  });
});
