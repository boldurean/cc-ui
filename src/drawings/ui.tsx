import type { LucideIcon } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Words } from '@/drawings/kit';
import { cellsOf, loaderRhythms, seedFrom } from '@/registry/default/ui/loader';
import { cn } from 'cn';

// The components' own parts as they look in the product, drawn in real px. A drawing puts them in a
// scaled group, so edges keep their hairline while everything else grows.

type At = { x: number; y: number; className?: string };
type Anchor = 'start' | 'middle' | 'end';
type TextProps = At & { anchor?: Anchor; size?: number; children: ReactNode };

/** Text in the product, at weight 500. `y` is the middle of the line. */
export const Label = ({ size = 14, ...props }: TextProps) => <Words size={size} {...props} />;

export const Text = ({ className, ...props }: TextProps) => (
  <Label {...props} className={cn('font-normal', className)} />
);

/** Second text: placeholders, descriptions, shortcuts. */
export const Quiet = ({ className, ...props }: TextProps) => (
  <Label {...props} className={cn('fill-muted-foreground font-normal', className)} />
);

const surfaces = {
  field: 'fill-background stroke-input dark:fill-input/32',
  card: 'fill-card stroke-border',
  popup: 'fill-popover stroke-border',
  page: 'fill-background stroke-border',
  muted: 'fill-muted',
  accent: 'fill-accent',
  line: 'stroke-border',
  main: 'fill-primary',
  danger: 'fill-destructive',
  space: 'stroke-draw-line',
};

type BoxProps = At & { w: number; h: number; r?: number; look: keyof typeof surfaces };

export const Box = ({ x, y, w, h, r = 10, look, className }: BoxProps) => (
  <rect
    x={x + 0.5}
    y={y + 0.5}
    width={w - 1}
    height={h - 1}
    rx={r - 0.5}
    vectorEffect="non-scaling-stroke"
    strokeDasharray={look === 'space' ? '4 5' : undefined}
    className={cn(surfaces[look], className)}
  />
);

/** A hairline between groups, rows or cells. */
export const Rule = ({ d, className }: { d: string; className?: string }) => (
  <path d={d} vectorEffect="non-scaling-stroke" className={cn('stroke-border', className)} />
);

type IconProps = At & { of: LucideIcon; size?: number };

/** An icon by its center. */
export const Icon = ({ of: Glyph, x, y, size = 16, className }: IconProps) => (
  <Glyph
    x={x - size / 2}
    y={y - size / 2}
    size={size}
    className={cn('text-muted-foreground', className)}
  />
);

const buttons = {
  main: { box: 'main', text: 'fill-primary-foreground' },
  danger: { box: 'danger', text: 'fill-white' },
  outline: { box: 'field', text: 'fill-foreground' },
} as const;

type ButtonProps = At & { w: number; h?: number; look?: keyof typeof buttons; children: string };

export const Btn = ({ x, y, w, h = 32, look = 'outline', className, children }: ButtonProps) => (
  <g className={className}>
    <Box x={x} y={y} w={w} h={h} look={buttons[look].box} />
    <Label x={x + w / 2} y={y + h / 2} anchor="middle" className={buttons[look].text}>
      {children}
    </Label>
  </g>
);

type RingProps = At & { w: number; h: number; r?: number };

type FramedProps = { x: number; y: number; w: number; h: number; sheet: number };

/** A dialog or a card: a white sheet in a gray frame, 4 px wide, with room for the buttons below it.
 *  `sheet` is how tall the white part is. */
export const Framed = ({ x, y, w, h, sheet }: FramedProps) => (
  <>
    <rect
      x={x + 0.5}
      y={y + 0.5}
      width={w - 1}
      height={h - 1}
      rx={14}
      className="fill-[color-mix(in_srgb,var(--popover),var(--foreground)_10%)] stroke-border dark:fill-[color-mix(in_srgb,var(--popover),var(--foreground)_7%)]"
    />
    <rect x={x + 4} y={y + 4} width={w - 8} height={sheet} rx={10} className="fill-popover" />
  </>
);

/** Focus on a field: its edge and the soft ring around it. */
export const Ring = ({ x, y, w, h, r = 10, className }: RingProps) => (
  <g className={className}>
    <rect
      x={x - 1.5}
      y={y - 1.5}
      width={w + 3}
      height={h + 3}
      rx={r + 1.5}
      strokeWidth="3"
      className="stroke-ring/24"
    />
    <rect
      x={x + 0.5}
      y={y + 0.5}
      width={w - 1}
      height={h - 1}
      rx={r - 0.5}
      vectorEffect="non-scaling-stroke"
      className="stroke-ring"
    />
  </g>
);

/** Where the next letter goes. */
export const Caret = ({ x, y, className }: At) => (
  <path d={`M${x} ${y - 8}v16`} className={cn('stroke-foreground', className)} />
);

const ticks = { on: 'M4.2 8.3l2.5 2.5 5.1-5.4', mixed: 'M4.5 8h7' };

/** A 16 px checkbox by its top left corner. */
export const Check = ({
  x,
  y,
  state = 'off',
  className,
}: At & { state?: 'off' | 'on' | 'mixed' }) => (
  <g className={className}>
    <Box x={x} y={y} w={16} h={16} r={4} look={state === 'off' ? 'field' : 'main'} />
    {state === 'off' ? null : (
      <path
        d={ticks[state]}
        transform={`translate(${x} ${y})`}
        strokeWidth="1.6"
        strokeLinecap="round"
        className="stroke-primary-foreground"
      />
    )}
  </g>
);

/** A 16 px radio by its center. */
export const Radio = ({ x, y, on = false, className }: At & { on?: boolean }) => (
  <g className={className}>
    <circle
      cx={x}
      cy={y}
      r={on ? 8 : 7.5}
      vectorEffect="non-scaling-stroke"
      className={on ? 'fill-primary' : 'fill-background stroke-input dark:fill-input/32'}
    />
    {on ? <circle cx={x} cy={y} r="3" className="fill-primary-foreground" /> : null}
  </g>
);

/** The finger or pointer that does the thing. */
export const Tap = ({ x, y, className }: At) => (
  <circle
    cx={x}
    cy={y}
    r="9"
    vectorEffect="non-scaling-stroke"
    className={cn('fill-foreground/12 stroke-foreground/48', className)}
  />
);

type RowsProps = { x: number; y: number; w: number; h?: number };

/** The highlighted row of a list. */
export const Lit = ({ x, y, w, h = 28, className }: RowsProps & { className?: string }) => (
  <Box x={x} y={y} w={w} h={h} r={8} look="accent" className={className} />
);

/** Text people are typing, with the caret at its end. */
export const Typed = ({ children, ...props }: TextProps) => (
  <Text {...props}>
    {children}
    <tspan className="font-light">|</tspan>
  </Text>
);

type FieldProps = At & { w: number; h?: number; label?: string; children?: ReactNode };

/** A field by the top of its label: 16 px of label, 8 px of gap, then the frame. */
export const Field = ({ x, y, w, h = 32, label, className, children }: FieldProps) => (
  <g className={className}>
    {label ? (
      <Label x={x} y={y + 8}>
        {label}
      </Label>
    ) : null}
    <Box x={x} y={y + 24} w={w} h={h} look="field" />
    {children}
  </g>
);

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((name, index) => ({ name, index }));
// December 2026 starts on a Tuesday. Six weeks, as the calendar always shows.
const days = Array.from({ length: 42 }, (_, index) => ({
  index,
  day: index === 0 ? 30 : index <= 31 ? index : index - 31,
  out: index === 0 || index > 31,
}));

type MonthProps = {
  x: number;
  y: number;
  cell: { w: number; h: number };
  weeks?: number;
  size?: number;
};

/** December 2026, Monday first. `y` is the top of the weekday row. */
export const Month = ({ x, y, cell, weeks = 6, size = 13 }: MonthProps) => (
  <>
    {weekdays.map(({ name, index }) => (
      <Quiet
        key={index}
        x={x + (index + 0.5) * cell.w}
        y={y + cell.h / 2}
        size={size - 1}
        anchor="middle"
      >
        {name}
      </Quiet>
    ))}
    {days.slice(0, weeks * 7).map(({ index, day, out }) => (
      <Text
        key={index}
        x={x + ((index % 7) + 0.5) * cell.w}
        y={y + (Math.floor(index / 7) + 1.5) * cell.h}
        size={size}
        anchor="middle"
        className={out ? 'fill-muted-foreground/64' : undefined}
      >
        {day}
      </Text>
    ))}
  </>
);

type WindowProps = { w: number; h: number; children: ReactNode };

/** The app's window behind a dialog or a sheet. What slides out of it is cut at its edge. */
export const Window = ({ w, h, children }: WindowProps) => (
  <>
    {/* The inner svg cuts at the edges, the clip rounds the corners. */}
    <svg width={w} height={h} overflow="hidden">
      <g style={{ clipPath: 'inset(0 round 12px) view-box' }}>
        <rect width={w} height={h} className="fill-background" />
        {children}
      </g>
    </svg>
    <Box x={0} y={0} w={w} h={h} r={12} look="line" />
  </>
);

/** The page steps back while something is open over it. */
export const Backdrop = ({ w, h, className }: { w: number; h: number; className?: string }) => (
  <rect width={w} height={h} className={cn('fill-black/16 dark:fill-black/48', className)} />
);

type FactProps = { x: number; end: number; y: number; name: string; children: string };

/** A name on the left, its value on the right. */
export const Fact = ({ x, end, y, name, children }: FactProps) => (
  <>
    <Quiet x={x} y={y} size={13}>
      {name}
    </Quiet>
    <Text x={end} y={y} size={13} anchor="end">
      {children}
    </Text>
  </>
);

type DotsProps = At & { columns?: number; seed?: string };

/** The Paper Loader itself, by its top left corner: the same grid, dots and rhythm. */
export const LoaderDots = ({ x, y, columns = 3, seed = 'wait', className }: DotsProps) => {
  const rhythm = columns > 3 ? loaderRhythms.strip : loaderRhythms.compact;
  return (
    <g transform={`translate(${x} ${y})`} className={cn('fill-foreground', className)}>
      {cellsOf(columns, seedFrom(seed), rhythm).map((cell) => (
        <circle
          key={cell.index}
          cx={cell.x}
          cy={cell.y}
          r="1.5"
          style={
            {
              '--dot-cycle': `${cell.cycle}ms`,
              '--dot-delay': `${cell.delay}ms`,
            } as CSSProperties
          }
          className={cn(rhythm.animation, 'motion-reduce:animate-loader-dot-reduced')}
        />
      ))}
    </g>
  );
};

type ChevronProps = At & { open: string; closed: string };

/** A chevron that turns over: the two class names show one side each. */
export const Chevron = ({ x, y, open, closed }: ChevronProps) => (
  <>
    <path
      d={`M${x - 4} ${y + 2}l4 -4l4 4`}
      strokeWidth="1.5"
      strokeLinecap="round"
      className={cn('stroke-muted-foreground', open)}
    />
    <path
      d={`M${x - 4} ${y - 2}l4 4l4 -4`}
      strokeWidth="1.5"
      strokeLinecap="round"
      className={cn('stroke-muted-foreground', closed)}
    />
  </>
);
