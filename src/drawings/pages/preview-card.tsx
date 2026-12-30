import {
  type Box,
  box,
  cornersOf,
  lineBetween,
  mix,
  part,
  scaled,
  settle,
  soft,
  type Spot,
} from '@/drawings/geometry';
import { Pointer } from '@/drawings/parts';
import { Ink, Label, makePlan, Tint } from '@/drawings/plan';

const link: Spot = { x: 76, y: 176 };
const page: Box = { x: 206, y: 14, w: 238, h: 178, r: 14 };
const small = 0.44;

const [rests, opens, presses, closes] = [0.7, 1.5, 3.6, 6];

const sizeAt = (time: number) => {
  const card = small * settle(part(time, opens, opens + 0.5));
  const whole = mix(card, 1, settle(part(time, presses, presses + 0.8)));
  return whole * (1 - soft(time, closes, closes + 0.4));
};

const inside = ({ x, y, w, h }: Box, by: number) => {
  const at = (dx: number, dy: number) => `${x + dx * by} ${y + dy * by}`;
  return [
    `M${at(18, 18)}h${84 * by}v${64 * by}h${-84 * by}z`,
    `M${at(118, 28)}h${88 * by}M${at(118, 48)}h${62 * by}M${at(118, 68)}h${74 * by}`,
    `M${at(18, 106)}h${w - 36 * by}M${at(18, 126)}h${w - 60 * by}M${at(18, 146)}h${w - 90 * by}`,
    `M${at(0, h / by - 14)}`,
  ].join('');
};

const Copy = ({ by, opacity = 1 }: { by: number; opacity?: number }) => {
  const at = scaled(page, link, by);
  return (
    <g opacity={opacity}>
      <Tint d={box(at)} />
      <Ink d={box(at)} />
      <Ink as="detail" d={inside(at, by)} />
    </g>
  );
};

const Rays = ({ to, opacity }: { to: number; opacity: number }) => (
  <Ink
    as="guide"
    d={cornersOf(scaled(page, link, to))
      .map((corner) => lineBetween(link, corner, 12, 0))
      .join('')}
    opacity={2 * opacity}
  />
);

export const { Hero, Compact } = makePlan({
  loop: 7,
  still: 2.7,
  compact: { x: 26, y: 6, width: 426, height: 196 },
  draw: (time) => {
    const by = sizeAt(time);
    const shown = soft(time, opens, opens + 0.2) * (1 - soft(time, closes, closes + 0.35));
    const press = soft(time, presses - 0.1, presses + 0.4);

    return (
      <>
        <Rays opacity={shown} to={1} />
        <Ink as="hidden" d={box(page)} opacity={shown} />
        <Copy by={by} opacity={shown} />
        <Ink as="detail" d="M34 156h72M34 196h58" />
        <Ink as="detail" d="M34 184h84" />
        <Label anchor="start" x={34} y={link.y}>
          USB-C dock
        </Label>
        <g opacity={soft(time, 0.2, rests)}>
          <Pointer press={press} x={link.x + 36} y={link.y + 1} />
        </g>
        <Label
          opacity={soft(time, opens + 0.2, opens + 0.5) * (1 - soft(time, presses, presses + 0.3))}
          quiet
          x={168}
          y={214}
        >
          A glimpse
        </Label>
        <Label
          opacity={
            soft(time, presses + 0.6, presses + 0.9) * (1 - soft(time, closes - 0.2, closes))
          }
          quiet
          x={page.x + page.w / 2}
          y={214}
        >
          The page
        </Label>
      </>
    );
  },
});
