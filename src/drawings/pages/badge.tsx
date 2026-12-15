import type { ReactNode } from 'react';
import { Drawing, Leader, Note, opacity, Timeline, Words } from '@/drawings/kit';
import { cn } from 'cn';

// A badge names the state of the thing beside it. One invoice becomes late, and only its badge
// changes: the tone, the icon and the label. Sizes are the real ones in px.
const real = { height: 18, radius: 6, edge: 4, icon: 12, gap: 4, type: 12, rowType: 14 };

// Lucide's check, clock and circle-alert, on their 24 grid.
const icons = {
  check: 'M20 6 9 17l-5-5',
  clock: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2',
  alert: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 8v4M12 16h.01',
};

type Look = {
  label: string;
  /** How wide the label is. */
  text: number;
  icon?: string;
  ground: string;
  ink: string;
  line: string;
};

const looks = {
  paid: {
    label: 'Paid',
    text: 22.82,
    icon: icons.check,
    ground: 'fill-success/8 dark:fill-success/16',
    ink: 'fill-success-foreground',
    line: 'stroke-success-foreground',
  },
  due: {
    label: 'Due Friday',
    text: 56.3,
    icon: icons.clock,
    ground: 'fill-warning/8 dark:fill-warning/16',
    ink: 'fill-warning-foreground',
    line: 'stroke-warning-foreground',
  },
  overdue: {
    label: 'Overdue',
    text: 45.2,
    icon: icons.alert,
    ground: 'fill-destructive/8 dark:fill-destructive/16',
    ink: 'fill-destructive-foreground',
    line: 'stroke-destructive-foreground',
  },
  draft: {
    label: 'Draft',
    text: 26.42,
    ground: 'fill-secondary',
    ink: 'fill-secondary-foreground',
    line: 'stroke-secondary-foreground',
  },
} satisfies Record<string, Look>;

const iconSpace = (look: Look) => (look.icon ? real.icon + real.gap : 0);
const widthOf = (look: Look) => real.edge * 2 + iconSpace(look) + look.text;

type BadgeProps = { look: Look; x: number; y: number; scale: number; className?: string };

const BadgePart = ({ look, x, y, scale, className }: BadgeProps) => (
  <g className={className}>
    <rect
      x={x}
      y={y - (real.height * scale) / 2}
      width={widthOf(look) * scale}
      height={real.height * scale}
      rx={real.radius * scale}
      className={look.ground}
    />
    {look.icon ? (
      <path
        d={look.icon}
        transform={`translate(${x + real.edge * scale} ${y - (real.icon * scale) / 2}) scale(${(real.icon * scale) / 24})`}
        strokeWidth="2"
        strokeLinecap="round"
        className={cn('fill-none opacity-80', look.line)}
      />
    ) : null}
    <Words
      x={x + (real.edge + iconSpace(look)) * scale}
      y={y}
      size={real.type * scale}
      className={look.ink}
    >
      {look.label}
    </Words>
  </g>
);

const loop = 6.4;
const tracks = {
  due: opacity([0, 1], [2.4, 1], [2.8, 0], [5.8, 0], [6.4, 1]),
  overdue: opacity([0, 0], [2.4, 0], [2.8, 1], [5.8, 1], [6.4, 0]),
  before: opacity([0, 1], [2.2, 1], [2.4, 0], [6.2, 0], [6.4, 1]),
  after: opacity([0, 0], [3, 0], [3.2, 1], [5.6, 1], [5.8, 0], [6.4, 0]),
};

type ListProps = { width: number; top: number; pitch: number; badgeX: number; scale: number };

const List = ({ width, top, pitch, badgeX, scale }: ListProps) => {
  const middle = (row: number) => top + pitch * (row + 0.5);
  const row = (index: number, id: string, amount: string, badge: ReactNode) => (
    <g key={id}>
      {index > 0 ? (
        <path d={`M0 ${top + pitch * index}H${width}`} className="stroke-border" />
      ) : null}
      <Words x={0} y={middle(index)} size={real.rowType * scale}>
        {id}
      </Words>
      {badge}
      <Words
        x={width}
        y={middle(index)}
        size={real.rowType * scale}
        anchor="end"
        className="font-normal"
      >
        {amount}
      </Words>
    </g>
  );
  const place = { x: badgeX, scale };

  return (
    <>
      {row(0, 'INV-2041', '€1,250.00', <BadgePart look={looks.paid} y={middle(0)} {...place} />)}
      {row(
        1,
        'INV-2042',
        '€480.00',
        <>
          <BadgePart look={looks.due} y={middle(1)} className="badge-due" {...place} />
          <BadgePart look={looks.overdue} y={middle(1)} className="badge-overdue" {...place} />
        </>
      )}
      {row(2, 'INV-2043', '€96.50', <BadgePart look={looks.draft} y={middle(2)} {...place} />)}
    </>
  );
};

const hero = { width: 480, top: 46, pitch: 56, badgeX: 132, scale: 1.3 };
const heroMiddle = (row: number) => hero.top + hero.pitch * (row + 0.5);
const edgeOf = (look: Look) => hero.badgeX + widthOf(look) * hero.scale;
const iconX = hero.badgeX + (real.edge + real.icon / 2) * hero.scale;
const labelX = hero.badgeX + (real.edge + iconSpace(looks.paid) + looks.paid.text / 2) * hero.scale;
const badgeTop = heroMiddle(0) - (real.height * hero.scale) / 2 - 4;

const ToneNote = ({ look, row, children }: { look: Look; row: number; children: string }) => (
  <>
    <Leader d={`M${edgeOf(look) + 6} ${heroMiddle(row)}h14`} />
    <Note x={edgeOf(look) + 26} y={heroMiddle(row)}>
      {children}
    </Note>
  </>
);

export const Hero = () => (
  <Drawing width={480} height={224}>
    <Timeline name="badge" loop={loop} tracks={tracks} />
    <List {...hero} />
    <g className="badge-before">
      <Leader d={`M${iconX} 40V${badgeTop}M${labelX} 22V${badgeTop}`} />
      <Note x={iconX} y={31} anchor="middle">
        Icon
      </Note>
      <Note x={labelX} y={13} anchor="middle">
        Label
      </Note>
      <ToneNote look={looks.paid} row={0}>
        Tone: success
      </ToneNote>
    </g>
    <g className="badge-after">
      <ToneNote look={looks.overdue} row={1}>
        Tone: error
      </ToneNote>
    </g>
  </Drawing>
);

export const Compact = () => (
  <Drawing width={336} height={128}>
    <Timeline name="badge" loop={loop} tracks={tracks} />
    <List width={336} top={1} pitch={42} badgeX={104} scale={1.15} />
  </Drawing>
);
