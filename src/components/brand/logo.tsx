import { type CSSProperties, type ReactNode, useId } from 'react';
import { type Light, lights, places } from '@/components/docs/brand-mark';
import { cn } from 'cn';

type Place = Pick<Light, 'x' | 'y'>;

const pitch = 120;
const cornerOf = ({ x, y }: Place) => ({ x: 50 + x * pitch, y: 50 + y * pitch });
const isLit = ({ x, y }: Place) => lights.some((light) => light.x === x && light.y === y);

const outline =
  'M326.4 0c81.8 0 122.7 0 153.9 15.9a146 146 0 0 1 63.8 63.8c15.9 31.2 15.9 72.1 15.9 153.9L560 326.4c0 81.8 0 122.7-15.9 153.9a146 146 0 0 1-63.8 63.8c-31.2 15.9-72.1 15.9-153.9 15.9L233.6 560c-81.8 0-122.7 0-153.9-15.9a146 146 0 0 1-63.8-63.8c-15.9-31.2-15.9-72.1-15.9-153.9L0 233.6c0-81.8 0-122.7 15.9-153.9a146 146 0 0 1 63.8-63.8c31.2-15.9 72.1-15.9 153.9-15.9Z';

const cellPath = (place: Place) => {
  const { x, y } = cornerOf(place);
  const round = (column: number, row: number) => (place.x === column && place.y === row ? 60 : 25);
  const [a, b, c, d] = [round(0, 0), round(3, 0), round(3, 3), round(0, 3)] as const;
  return `M${x + a} ${y}h${100 - a - b}a${b} ${b} 0 0 1 ${b} ${b}v${100 - b - c}a${c} ${c} 0 0 1 ${-c} ${c}h${c + d - 100}a${d} ${d} 0 0 1 ${-d} ${-d}v${a + d - 100}a${a} ${a} 0 0 1 ${a} ${-a}z`;
};

type Stop = { at?: number; color: string; opacity?: number };

const Fade = ({ id, stops }: { id: string; stops: readonly Stop[] }) => (
  <linearGradient id={id} x2="0" y2="1">
    {stops.map(({ at = 0, color, opacity }) => (
      <stop key={at} offset={at} stopOpacity={opacity} className={color} />
    ))}
  </linearGradient>
);

const Shadow = ({ y, blur, opacity }: { y: number; blur: number; opacity: number }) => (
  <feDropShadow
    dx="0"
    dy={y}
    stdDeviation={blur}
    floodOpacity={opacity}
    className="[flood-color:#050f5a] dark:[flood-color:#000]"
  />
);

const glass = '[stop-color:#fff] dark:[stop-color:var(--color-cobalt-500)]';
const shine = '[stop-color:#fff] dark:[stop-color:var(--color-cobalt-300)]';

const Paints = ({ id }: { id: string }) => (
  <defs>
    <Fade
      id={`${id}tile`}
      stops={[
        { color: '[stop-color:#4d74f7] dark:[stop-color:#1d2030]' },
        { at: 1, color: '[stop-color:var(--color-cobalt-800)] dark:[stop-color:#0b0c14]' },
      ]}
    />
    <Fade
      id={`${id}off`}
      stops={[
        { color: glass, opacity: 0.24 },
        { at: 1, color: glass, opacity: 0.12 },
      ]}
    />
    <Fade
      id={`${id}on`}
      stops={[{ color: '[stop-color:#fff]' }, { at: 1, color: '[stop-color:#dfe6ff]' }]}
    />
    <Fade
      id={`${id}main`}
      stops={[{ color: '[stop-color:#ff9330]' }, { at: 1, color: '[stop-color:#ff6a00]' }]}
    />
    <Fade
      id={`${id}rim`}
      stops={[
        { color: shine, opacity: 0.75 },
        { at: 0.35, color: shine, opacity: 0.08 },
        { at: 1, color: shine, opacity: 0.24 },
      ]}
    />
    <clipPath id={`${id}inside`}>
      <path d={outline} />
    </clipPath>
    <filter id={`${id}blur`} x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
    <filter
      id={`${id}float`}
      x="-20%"
      y="-10%"
      width="140%"
      height="140%"
      colorInterpolationFilters="sRGB"
    >
      <Shadow y={3} blur={2} opacity={0.36} />
      <Shadow y={13} blur={12} opacity={0.4} />
    </filter>
  </defs>
);

const dots = [38, 62].flatMap((y) => [26, 50, 74].map((x) => ({ x, y })));

const signs: Record<Light['part'], ReactNode> = {
  button: <path d="M50 26V74M26 50H74" className="stroke-white" />,
  loader: dots.map(({ x, y }, index) => (
    <circle
      key={`${x}-${y}`}
      cx={x}
      cy={y}
      r="8.3"
      style={{ animationDelay: `${((index * 5) % 6) * 70}ms` }}
      className="fill-cobalt-800 stroke-none motion-safe:animate-logo-wait"
    />
  )),
  switch: (
    <>
      <rect x="14" y="27" width="72" height="46" rx="23" className="fill-cobalt-800 stroke-none" />
      <circle cx="63" cy="50" r="14.7" className="fill-white stroke-none" />
    </>
  ),
  cursor: (
    <path
      d="M50 34V66M38 25Q50 25 50 34Q50 25 62 25M38 75Q50 75 50 66Q50 75 62 75"
      className="stroke-11"
    />
  ),
  radio: <circle cx="50" cy="50" r="18.5" className="fill-cobalt-800 stroke-none" />,
  check: (
    <path
      d="M27 52L43.5 68.5L73 35"
      strokeDasharray="72"
      className="motion-safe:animate-logo-check"
    />
  ),
};

const story: Partial<Record<Light['part'], string>> = {
  button: '@min-[3rem]:motion-safe:animate-logo-press',
  check: '@min-[3rem]:motion-safe:animate-logo-done',
};

const movesOf = (light: Light, isBusy: boolean) => {
  const { x, y } = cornerOf(light);
  const [right, down] = light.step;
  return {
    className: cn(
      story[light.part],
      isBusy && 'motion-safe:animate-mark-step motion-reduce:animate-pulse'
    ),
    style: {
      '--step': `${right * pitch}px ${down * pitch}px`,
      transformOrigin: `${x + 50}px ${y + 50}px`,
    } as CSSProperties,
  };
};

const Plate = ({ light, fill }: { light: Light; fill: string }) => (
  <rect
    {...cornerOf(light)}
    width="100"
    height="100"
    fill={fill}
    strokeWidth="2"
    className={cn(
      '[rx:25px]',
      light.part === 'button' ? 'stroke-white/35' : 'stroke-white/90',
      light.part === 'radio' && '@min-[3rem]:[rx:50px]'
    )}
  />
);

const Sign = ({ light }: { light: Light }) => {
  const { x, y } = cornerOf(light);
  return (
    <g
      transform={`translate(${x} ${y})`}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fill-none stroke-cobalt-800 stroke-14 @max-[3rem]:hidden"
    >
      {signs[light.part]}
    </g>
  );
};

export const Logo = ({ busy = false, className }: { busy?: boolean; className?: string }) => {
  const id = useId();
  const paint = (name: string) => `url(#${id}${name})`;
  return (
    <span aria-hidden="true" className={cn('@container block', className)}>
      <svg viewBox="0 0 560 560" className="size-full overflow-visible">
        <Paints id={id} />
        <path
          d={outline}
          transform="translate(0 9)"
          filter={paint('blur')}
          className="fill-[#050f5a]/20 dark:fill-black/20"
        />
        <path d={outline} fill={paint('tile')} />
        <path
          d={outline}
          fill="none"
          stroke={paint('rim')}
          clipPath={paint('inside')}
          strokeWidth="6"
        />
        {places.map((place) => (
          <path
            key={`${place.x}-${place.y}`}
            d={cellPath(place)}
            fill={paint('off')}
            stroke={paint('rim')}
            strokeOpacity="0.5"
            strokeWidth="2.5"
            className={cn(isLit(place) && '@min-[3rem]:hidden')}
          />
        ))}
        <g filter={paint('float')}>
          {lights.map((light) => (
            <g key={light.part} {...movesOf(light, busy)}>
              <Plate light={light} fill={paint(light.part === 'button' ? 'main' : 'on')} />
            </g>
          ))}
        </g>
        {lights.map((light) => (
          <g key={light.part} {...movesOf(light, busy)}>
            <Sign light={light} />
          </g>
        ))}
      </svg>
    </span>
  );
};
