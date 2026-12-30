import type { ReactNode } from 'react';
import { type Light, lights, places } from '@/components/docs/brand-mark';
import { cn } from 'cn';

const tile =
  'M299.2 0c74.487 0 111.73 0 140.181 14.496a133 133 0 0 1 58.123 58.123c14.496 28.45 14.496 65.694 14.496 140.181V299.2c0 74.487 0 111.73-14.496 140.181a133 133 0 0 1-58.123 58.123c-28.45 14.496-65.694 14.496-140.181 14.496H212.8c-74.487 0-111.73 0-140.181-14.496a133 133 0 0 1-58.123-58.123c-14.496-28.45-14.496-65.694-14.496-140.181V212.8c0-74.487 0-111.73 14.496-140.181a133 133 0 0 1 58.123-58.123c28.45-14.496 65.694-14.496 140.181-14.496Z';

const Tile = () => (
  <svg viewBox="0 0 512 512" className="absolute inset-0 size-full overflow-visible">
    <linearGradient id="logo-tile" x2="0" y2="1">
      <stop className="[stop-color:var(--color-cobalt-500)] dark:[stop-color:#1d2030]" />
      <stop offset="1" className="[stop-color:var(--color-cobalt-800)] dark:[stop-color:#0b0c14]" />
    </linearGradient>
    <path
      d={tile}
      fill="url(#logo-tile)"
      className="stroke-white/20 stroke-2 dark:stroke-cobalt-300/30"
    />
  </svg>
);

const dots = [35, 57].flatMap((y) => [24, 46, 68].map((x) => ({ x, y })));

const signs: Record<Light['part'], ReactNode> = {
  button: <path d="M46 24V68M24 46H68" />,
  loader: dots.map(({ x, y }, index) => (
    <circle
      key={`${x}-${y}`}
      cx={x}
      cy={y}
      r="7.6"
      style={{ animationDelay: `${((index * 5) % 6) * 70}ms` }}
      className="fill-current stroke-none motion-safe:animate-logo-wait"
    />
  )),
  switch: (
    <>
      <rect x="13" y="25" width="66" height="42" rx="21" className="fill-current stroke-none" />
      <circle cx="58" cy="46" r="13.5" className="fill-white stroke-none" />
    </>
  ),
  cursor: (
    <path
      d="M46 31V61M35 23Q46 23 46 31Q46 23 57 23M35 69Q46 69 46 61Q46 69 57 69"
      className="stroke-10"
    />
  ),
  radio: <circle cx="46" cy="46" r="17" className="fill-current stroke-none" />,
  check: (
    <path d="M25 48L40 63L67 32" strokeDasharray="66" className="motion-safe:animate-logo-check" />
  ),
};

const looks: Partial<Record<Light['part'], string>> = {
  button: 'from-[#ff9330] to-[#ff6a00] text-white motion-safe:animate-logo-press',
  radio: 'rounded-full',
  check: 'motion-safe:animate-logo-done',
};

const Part = ({ part }: Pick<Light, 'part'>) => (
  <span
    className={cn(
      'rounded-[4.5cqw] bg-linear-to-b from-white to-[#dfe6ff] text-cobalt-800',
      'shadow-[0_0.6cqw_0.8cqw,0_2.2cqw_3.6cqw] shadow-cobalt-950/40 dark:shadow-black/60',
      looks[part]
    )}
  >
    <svg
      viewBox="0 0 92 92"
      className="size-full fill-none stroke-current stroke-13"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {signs[part]}
    </svg>
  </span>
);

const Quiet = () => (
  <span
    className={cn(
      'rounded-[4.5cqw] nth-1:rounded-tl-[11cqw] nth-4:rounded-tr-[11cqw] nth-13:rounded-bl-[11cqw] nth-16:rounded-br-[11cqw]',
      'bg-linear-to-b from-white/20 to-white/10 inset-ring inset-ring-white/10',
      'dark:from-cobalt-500/25 dark:to-cobalt-500/15 dark:inset-ring-cobalt-300/10'
    )}
  />
);

export const Logo = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn('@container relative', className)}>
    <Tile />
    <div className="absolute inset-[9.375cqw] grid grid-cols-4 grid-rows-4 gap-[3.125cqw]">
      {places.map(({ x, y }) => {
        const light = lights.find((one) => one.x === x && one.y === y);
        return light ? <Part key={light.part} part={light.part} /> : <Quiet key={`${x}-${y}`} />;
      })}
    </div>
  </div>
);
