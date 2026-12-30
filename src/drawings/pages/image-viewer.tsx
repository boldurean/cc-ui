import {
  areaOf,
  type Box,
  box,
  circle,
  cornersOf,
  journey,
  lineBetween,
  mix,
  scaled,
  soft,
  type Spot,
  trip,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Clip, Ink, Label, makePlan, Tint } from '@/drawings/plan';

const stage: Box = { x: 40, y: 14, w: 400, h: 200, r: 14 };
const picture: Box = { x: 118, y: 46, w: 244, h: 136, r: 8 };
const disks = [0, 1, 2, 3, 4, 5, 6, 7].map((index) => ({
  name: index + 1,
  x: picture.x + 14 + (index % 4) * 55,
  y: picture.y + 14 + Math.floor(index / 4) * 56,
  w: 49,
  h: 50,
  r: 5,
}));
const target = disks.at(6) ?? picture;
const spot: Spot = { x: target.x + 37, y: target.y + 38 };
const most = 2.7;

const Disk = ({ at, by, name }: { at: Box; by: number; name: number }) => (
  <>
    <Ink as="detail" d={box(at)} opacity={1.4} />
    <Ink
      as="detail"
      d={`M${at.x + 7 * by} ${at.y + 9 * by}h${24 * by}M${at.x + 7 * by} ${at.y + 15 * by}h${16 * by}`}
      opacity={0.7}
    />
    <Ink d={circle(at.x + 37 * by, at.y + 38 * by, 4 * by)} opacity={name === 7 ? 1 : 0.4} />
    {name === 7 ? <Tint d={circle(at.x + 37 * by, at.y + 38 * by, 4 * by)} opacity={5} /> : null}
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 7.2,
  still: 3.2,
  compact: { x: 32, y: 6, width: 416, height: 216 },
  draw: (time, id) => {
    const by = mix(1, most, trip(time, 1.4, 5, 1.2));
    const at = scaled(picture, spot, by);
    const near = soft(by, 1.6, most);
    const pointer = journey(time, { x: 410, y: 190 }, [
      { at: 1.2, takes: 0.8, ...spot },
      { at: 7, takes: 0.8, x: 410, y: 190 },
    ]);
    const { left, right, top, bottom } = areaOf(stage);

    return (
      <>
        <Clip id={`${id}-stage`} d={box(stage)} />
        <g clipPath={`url(#${id}-stage)`}>
          <Ink
            as="guide"
            d={cornersOf(scaled(picture, spot, 4))
              .map((corner) => lineBetween(spot, corner, 10, 0))
              .join('')}
            opacity={2 * soft(by, 1, 1.3)}
          />
          <Tint d={box(at)} />
          <Ink d={box(at)} />
          <Ink as="hidden" d={box(picture)} opacity={soft(by, 1, 1.4)} />
          {disks.map(({ name, ...disk }) => (
            <Disk at={scaled(disk, spot, by)} by={by} key={name} name={name} />
          ))}
        </g>
        <Ink d={box(stage)} />
        <Pointer press={soft(time, 1.2, 1.7)} {...pointer} />
        <Label quiet x={(left + right) / 2} y={bottom + 20}>
          {near > 0.5 ? 'Disk 7, amber light' : 'It grows around the spot you press'}
        </Label>
        <Ink as="guide" d={`M${left} ${top}`} />
      </>
    );
  },
});
