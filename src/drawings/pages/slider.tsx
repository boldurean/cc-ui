import { across, hidden, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Label, Quiet, Tap } from '@/drawings/ui';

// Drag the thumb, read the value: the fill and the number follow it.
const loop = 6.4;
const track = { w: 280, h: 12, y: 40 };
const thumb = { w: 20, h: 14 };
const at = (value: number) => (track.w - thumb.w) * value;
const drag = at(0.75) - at(0.4);

export const { Hero, Compact } = makeDrawing({
  name: 'slider',
  loop,
  width: track.w,
  height: 60,
  scale: 1.55,
  tracks: {
    low: hidden(loop, 2.5, 5.9),
    high: shown(loop, 2.6, 5.8),
    thumb: moves(loop, 0.6, [2.2, across(0)], [5.6, across(drag)]),
    fill: moves(
      loop,
      0.6,
      [2.2, `scaleX(${(at(0.4) + thumb.w / 2) / track.w})`],
      [5.6, `scaleX(${(at(0.75) + thumb.w / 2) / track.w})`]
    ),
    tap: pressed(loop, 2.5, 5.9),
  },
  part: (
    <>
      <Label x={0} y={8}>
        Volume
      </Label>
      <Quiet x={track.w} y={8} anchor="end" className="slider-low">
        40%
      </Quiet>
      <Quiet x={track.w} y={8} anchor="end" className="slider-high">
        75%
      </Quiet>
      <g style={{ clipPath: 'inset(0 round 6px)' }}>
        <rect y={track.y - 6} width={track.w} height={track.h} className="fill-input" />
        <rect
          y={track.y - 6}
          width={track.w}
          height={track.h}
          className="slider-fill fill-foreground/16"
        />
      </g>
      <g className="slider-thumb">
        <rect
          x={at(0.4)}
          y={track.y - thumb.h / 2}
          width={thumb.w}
          height={thumb.h}
          rx="7"
          vectorEffect="non-scaling-stroke"
          className="fill-white stroke-black/16"
        />
        <Tap x={at(0.4) + thumb.w / 2} y={track.y} className="slider-tap" />
      </g>
    </>
  ),
});
