import { across, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Label, Quiet, Tap } from '@/drawings/ui';

// The handle is pulled to the right: the list gets wider and shows the times, the rest gives way.
const loop = 7;
const frame = { w: 336, h: 176 };
const edge = 116;
const pull = 58;
const gap = 10;
const sheetClass = 'fill-popover';
const litClass = 'fill-[color-mix(in_srgb,var(--popover),var(--foreground)_5%)]';

const rows = [
  { title: 'Disk 4 failed', time: '07:52', y: 34 },
  { title: 'Line is down', time: '08:44', y: 66 },
  { title: 'Too warm', time: '08:20', y: 98 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'resizable',
  loop,
  width: frame.w,
  height: frame.h,
  scale: 1.2,
  tracks: {
    edge: moves(loop, 0.9, [2, across(0)], [5.2, across(pull)]),
    time: shown(loop, 2.5, 5.2),
    dark: shown(loop, 1.8, 2.9),
    tap: pressed(loop, 2.3, 5.5),
  },
  part: (
    <>
      <rect
        className="fill-[color-mix(in_srgb,var(--popover),var(--foreground)_10%)] stroke-border dark:fill-[color-mix(in_srgb,var(--popover),var(--foreground)_7%)]"
        height={frame.h - 1}
        rx={14}
        width={frame.w - 1}
        x={0.5}
        y={0.5}
      />
      {/* Each sheet is two pieces, so its round corners stay round while it grows. */}
      <rect className={sheetClass} height={168} rx={10} width={104} x={4} y={4} />
      <rect className={sheetClass} height={168} rx={10} width={130} x={frame.w - 134} y={4} />
      <g className="resizable-edge">
        <rect className={sheetClass} height={168} rx={10} width={96} x={edge - 96} y={4} />
        <rect className={sheetClass} height={168} rx={10} width={110} x={edge + gap} y={4} />
      </g>
      <rect className={litClass} height={28} rx={8} width={94} x={10} y={20} />
      <g className="resizable-edge">
        <rect className={litClass} height={28} rx={8} width={84} x={edge - 90} y={20} />
      </g>
      {rows.map(({ title, y }) => (
        <Label className="font-normal" key={title} x={18} y={y}>
          {title}
        </Label>
      ))}
      <g className="resizable-edge">
        <g className="resizable-time">
          {rows.map(({ time, y }) => (
            <Quiet anchor="end" key={time} x={edge - 12} y={y}>
              {time}
            </Quiet>
          ))}
        </g>
        <Label className="font-semibold" x={edge + gap + 16} y={34}>
          Disk 4 failed
        </Label>
        <Quiet x={edge + gap + 16} y={64}>
          Server 2, rack A4
        </Quiet>
        <Quiet x={edge + gap + 16} y={88}>
          A new one comes
        </Quiet>
        <Quiet x={edge + gap + 16} y={110}>
          at 10:30
        </Quiet>
        <rect
          className="fill-foreground/20"
          height={28}
          rx={2}
          width={4}
          x={edge + 3}
          y={frame.h / 2 - 14}
        />
        <rect
          className="resizable-dark fill-foreground"
          height={40}
          rx={2}
          width={4}
          x={edge + 3}
          y={frame.h / 2 - 20}
        />
        <Tap className="resizable-tap" x={edge + 5} y={frame.h / 2} />
      </g>
    </>
  ),
});
