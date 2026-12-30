import {
  areaOf,
  around,
  arrow,
  type Box,
  box,
  mix,
  part,
  path,
  settle,
  soft,
  type Spot,
  trip,
} from '@/drawings/geometry';
import { Lines, Plate } from '@/drawings/parts';
import { Ink, Label, makePlan } from '@/drawings/plan';

const screen: Box = { x: 40, y: 10, w: 400, h: 224, r: 14 };
const { left, right, bottom } = areaOf(screen);
const button = { w: 76, h: 24 };
const panel = { w: 164, h: 82 };
const gap = 8;
const reach = button.h / 2 + gap + panel.h / 2;
const needs = panel.h + 2 * gap;

const [high, low] = [46, 196];
const goes = { down: 0.9, up: 5.2, takes: 2.2 };
const heightAt = (time: number) => mix(high, low, trip(time, goes.down, goes.up, goes.takes));
const roomAt = (time: number) => bottom - heightAt(time) - button.h / 2;

const moments = Array.from({ length: 200 }, (_, index) => index * 0.05);
const flips = moments.find((time) => roomAt(time) < needs) ?? 0;
const returns = moments.find((time) => time > goes.up && roomAt(time) > needs) ?? 0;
const swings = 0.6;

const turnAt = (time: number) =>
  settle(part(time, flips, flips + swings)) - settle(part(time, returns, returns + swings));

const Room = ({ from, isShort }: { from: number; isShort: number }) => {
  const x = left + 34;
  return (
    <>
      <Ink as="guide" d={`M${x - 8} ${from}H${240 - button.w / 2 - 6}`} />
      <Ink as="detail" d={`M${x} ${from}V${bottom}${arrow({ x, y: bottom }, Math.PI / 2, 5)}`} />
      <Label anchor="start" quiet x={x + 10} y={(from + bottom) / 2}>
        {isShort > 0.5 ? 'No room' : 'Room'}
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 2.5,
  compact: { x: 32, y: 2, width: 416, height: 240 },
  draw: (time) => {
    const middle: Spot = { x: 240, y: heightAt(time) };
    const turn = turnAt(time);
    const heading = Math.PI / 2 - Math.PI * turn;
    const at = around(middle, reach, heading);
    const isMoving = Math.sin(Math.PI * Math.min(Math.max(turn, 0), 1));

    return (
      <>
        <Ink as="detail" d={box(screen)} />
        <Room from={middle.y + button.h / 2} isShort={turn} />
        <Ink
          as="transfer"
          d={`M${middle.x} ${middle.y + reach}A${reach} ${reach} 0 0 0 ${middle.x} ${middle.y - reach}`}
          opacity={isMoving}
        />
        <Ink as="axis" d={path([middle, at])} />
        <Plate at={{ x: at.x - panel.w / 2, y: at.y - panel.h / 2, ...panel, r: 10 }} tint={1} />
        <Lines lengths={[62, 128, 108]} x={at.x - 66} y={at.y - 22} />
        <Plate
          at={{ x: middle.x - button.w / 2, y: middle.y - button.h / 2, ...button, r: 7 }}
          name="Feedback"
        />
        <Label anchor="end" quiet x={right - 14} y={at.y} opacity={1 - soft(isMoving, 0, 0.3)}>
          {turn > 0.5 ? 'Above' : 'Below'}
        </Label>
      </>
    );
  },
});
