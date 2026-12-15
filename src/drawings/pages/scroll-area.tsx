import { across, makeDrawing, moves, Note, opacity, shown } from '@/drawings/kit';
import { Box, Text } from '@/drawings/ui';

// An edge fades only while there is more that way.
const loop = 8;
const view = { w: 250, h: 148 };
const row = 30;
const orders = Array.from({ length: 11 }, (_, index) => `Order ${4821 - index}`);
const travel = orders.length * row + 8 - view.h;
const track = view.h - 8;
const thumb = (track * view.h) / (orders.length * row + 8);
const strips = Array.from({ length: 12 }, (_, index) => index);

const Fade = ({ bottom = false, className }: { bottom?: boolean; className: string }) => (
  <g className={className}>
    {strips.map((strip) => (
      <rect
        key={strip}
        x="1"
        y={bottom ? view.h - (strip + 1) * 2 : strip * 2}
        width={view.w - 2}
        height="2"
        fillOpacity={0.96 - strip * 0.08}
        className="fill-background"
      />
    ))}
  </g>
);

export const { Hero, Compact } = makeDrawing({
  name: 'scroll-area',
  loop,
  width: view.w,
  height: view.h,
  scale: 1.35,
  tracks: {
    list: moves(
      loop,
      0.8,
      [1.8, across(0)],
      [4.2, across(0, -travel / 2)],
      [7, across(0, -travel)]
    ),
    thumb: moves(
      loop,
      0.8,
      [1.8, across(0)],
      [4.2, across(0, (track - thumb) / 2)],
      [7, across(0, track - thumb)]
    ),
    above: opacity([0, 0], [1.8, 0], [2.2, 1], [7.2, 1], [7.8, 0], [loop, 0]),
    below: opacity([0, 1], [4.6, 1], [5, 0], [7, 0], [7.4, 1], [loop, 1]),
    top: shown(loop, 0, 1.8),
    middle: shown(loop, 2.6, 4.2),
    end: shown(loop, 5, 7),
  },
  part: (
    <>
      <svg width={view.w} height={view.h} overflow="hidden">
        <g className="scroll-area-list">
          {orders.map((order, index) => (
            <Text key={order} x={16} y={4 + row * (index + 0.5)}>
              {order}
            </Text>
          ))}
        </g>
        <Fade className="scroll-area-above" />
        <Fade bottom className="scroll-area-below" />
        <rect
          x={view.w - 10}
          y="4"
          width="6"
          height={thumb}
          rx="3"
          className="scroll-area-thumb fill-foreground/24"
        />
      </svg>
      <Box x={0} y={0} w={view.w} h={view.h} look="line" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      {[
        ['top', 'Start: only below fades', 12],
        ['middle', 'Middle: both edges fade', 74],
        ['end', 'End: only above fades', 136],
      ].map(([key, words, at]) => (
        <Note
          key={key}
          x={x(0) - 12}
          y={y(Number(at))}
          anchor="end"
          className={`scroll-area-${key}`}
        >
          {String(words)}
        </Note>
      ))}
    </>
  ),
});
