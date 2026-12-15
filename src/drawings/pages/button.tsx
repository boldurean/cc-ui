import type { CSSProperties } from 'react';
import { Drawing, Measure, Note, opacity, Timeline, Words } from '@/drawings/kit';
import { dotTiming, loaderRhythms, seedFrom } from '@/registry/default/ui/loader';

// Loading keeps the width. The icon and the label go, their space stays, so the row around the
// button never jumps. Sizes are the real ones in px: the default button, New order with an icon.
const real = {
  height: 36,
  radius: 10,
  start: 12,
  icon: 16,
  gap: 8,
  label: 64.11,
  line: 20,
  end: 16,
};
const contentWidth = real.icon + real.gap + real.label;
const width = real.start + contentWidth + real.end;

const loop = 6.4;
const tracks = {
  rest: opacity([0, 1], [2.4, 1], [2.8, 0], [5.8, 0], [6.4, 1]),
  load: opacity([0, 0], [2.6, 0], [3, 1], [5.6, 1], [6, 0], [6.4, 0]),
  dim: opacity([0, 1], [2.4, 1], [2.8, 0.64], [5.8, 0.64], [6.4, 1]),
};

// A word whose rhythm leaves the fewest empty moments.
const seed = seedFrom('wait');
const dots = [0, 1, 2, 3, 4, 5].map((index) => {
  const { cycle, delay } = dotTiming(seed, index, loaderRhythms.compact);
  return {
    index,
    column: (index % 3) - 1,
    row: Math.floor(index / 3) - 0.5,
    style: { '--dot-cycle': `${cycle}ms`, '--dot-delay': `${delay}ms` } as CSSProperties,
  };
});

type PartProps = { x: number; y: number; scale: number };

const ButtonPart = ({ x, y, scale }: PartProps) => {
  const middle = y + (real.height * scale) / 2;
  const iconX = x + real.start * scale;
  const iconMiddle = iconX + (real.icon * scale) / 2;
  const labelX = iconX + (real.icon + real.gap) * scale;
  const contentMiddle = iconX + (contentWidth * scale) / 2;
  const arm = 4.67 * scale;

  return (
    <g className="button-dim">
      <rect
        x={x}
        y={y}
        width={width * scale}
        height={real.height * scale}
        rx={real.radius * scale}
        className="fill-primary"
      />
      <g className="stroke-primary-foreground/45" strokeDasharray="4 5">
        <rect
          x={iconX}
          y={middle - (real.icon * scale) / 2}
          width={real.icon * scale}
          height={real.icon * scale}
        />
        <rect
          x={labelX}
          y={middle - (real.line * scale) / 2}
          width={real.label * scale}
          height={real.line * scale}
        />
      </g>
      <g className="button-rest">
        <path
          d={`M${iconMiddle - arm} ${middle}h${arm * 2}M${iconMiddle} ${middle - arm}v${arm * 2}`}
          strokeWidth={1.33 * scale}
          strokeLinecap="round"
          className="stroke-primary-foreground"
        />
        <Words x={labelX} y={middle} size={14 * scale} className="fill-primary-foreground">
          New order
        </Words>
      </g>
      <g className="button-load fill-primary-foreground">
        {dots.map(({ index, column, row, style }) => (
          <circle
            key={index}
            cx={contentMiddle + column * 6 * scale}
            cy={middle + row * 6 * scale}
            r={1.5 * scale}
            style={style}
            className="animate-loader-dot-compact motion-reduce:animate-none"
          />
        ))}
      </g>
    </g>
  );
};

const scale = 3;
// Right up to the edge of the sheet, less the slash of the measure.
const hero = { x: 476 - width * scale, y: 56, scale };
const left = hero.x;
const right = hero.x + width * hero.scale;
const bottom = hero.y + real.height * hero.scale;

export const Hero = () => (
  <Drawing width={480} height={224}>
    <Timeline name="button" loop={loop} tracks={tracks} />
    <ButtonPart {...hero} />
    <Measure from={left} to={right} at={26} foot={hero.y - 8} label="W" />
    <Measure
      from={left}
      to={left + real.start * hero.scale}
      at={bottom + 30}
      foot={bottom + 8}
      label="12"
    />
    <Measure
      from={right - real.end * hero.scale}
      to={right}
      at={bottom + 30}
      foot={bottom + 8}
      label="16"
    />
    <Note x={(left + right) / 2} y={bottom + 30} anchor="middle" className="button-rest">
      At rest
    </Note>
    <Note x={(left + right) / 2} y={bottom + 30} anchor="middle" className="button-load">
      Loading, the same W
    </Note>
  </Drawing>
);

const small = { scale: 2.6 };

export const Compact = () => (
  <Drawing width={336} height={128}>
    <Timeline name="button" loop={loop} tracks={tracks} />
    <ButtonPart
      x={(336 - width * small.scale) / 2}
      y={(128 - real.height * small.scale) / 2}
      scale={small.scale}
    />
  </Drawing>
);
