import type { CSSProperties, ReactNode } from 'react';
import {
  pickRamps,
  rampsOf,
  themesOf,
  type Block,
  type Ramp,
} from '@/components/docs/kit/color-values';
import themeCss from '@/registry/default/styles/cc.css?raw';

const ramps = rampsOf(themeCss);
const themes = themesOf(themeCss);

const RampRow = ({ ramp: { name, swatches } }: { ramp: Ramp }) => (
  <figure className="@container flex flex-col gap-2">
    <figcaption className="text-sm font-medium text-foreground capitalize">{name}</figcaption>
    <ol className="grid grid-cols-4 gap-x-1 gap-y-3 @md:grid-cols-6 @2xl:grid-cols-11">
      {swatches.map(({ step, hex }) => (
        <li key={step} className="flex min-w-0 flex-col gap-1.5">
          <span
            aria-hidden
            className="h-10 rounded-md shadow-[inset_0_0_0_1px_--theme(--color-black/6%)] dark:shadow-[inset_0_0_0_1px_--theme(--color-white/8%)]"
            style={{ backgroundColor: hex }}
          />
          <span className="font-mono text-[11px] leading-4 text-foreground">{step}</span>
          <span className="font-mono text-[11px] leading-4 text-muted-foreground">{hex}</span>
        </li>
      ))}
    </ol>
  </figure>
);

export const Palette = ({ names }: { names: string[] }) => (
  <div className="not-prose my-6 flex flex-col gap-6">
    {pickRamps(ramps, names).map((ramp) => (
      <RampRow key={ramp.name} ramp={ramp} />
    ))}
  </div>
);

const lightAndDark = (role: string) => [
  themes.dark[`--${role}-foreground`],
  themes.light[`--${role}`],
  themes.light[`--${role}-foreground`],
];

const chartShades = ['petrol', 'orange', 'amber', 'teal', 'sky', 'gray'].map(
  (name) => `var(--chart-${name})`
);

const shadesOf = (name: string) => {
  const slug = name.toLowerCase();
  if (slug === 'charts') return chartShades;
  const ramp = pickRamps(ramps, [slug]).at(0);
  return ramp ? ramp.swatches.map(({ hex }) => hex) : lightAndDark(slug);
};

type ColorJobProps = { name: string; children: ReactNode };

export const ColorJob = ({ name, children }: ColorJobProps) => (
  <li className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1.5 text-sm leading-5 @lg:grid-cols-[5rem_13rem_minmax(0,1fr)]">
    <strong className="font-medium text-foreground">{name}</strong>
    <span aria-hidden="true" className="flex h-7 w-fit overflow-hidden rounded-lg">
      {shadesOf(name).map((shade) => (
        <span
          className="w-[calc(100%/11)] min-w-5"
          key={shade}
          style={{ backgroundColor: shade }}
        />
      ))}
    </span>
    <span className="text-muted-foreground @max-lg:col-start-2">{children}</span>
  </li>
);

type ColorJobsProps = { title: string; note: string; children: ReactNode };

export const ColorJobs = ({ title, note, children }: ColorJobsProps) => (
  <section className="not-prose @container border-t py-5 first:border-t-0">
    <div className="mb-3 flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground">{note}</p>
    </div>
    <ul className="flex flex-col gap-2.5">{children}</ul>
  </section>
);

type Kind = 'ground' | 'text' | 'fill' | 'edge' | 'ring' | 'tone';
export type RoleSample = { role: string; kind: Kind };

const sample = (role: string, kind: Kind): ReactNode => {
  const value = `var(--${role})`;
  const box = 'h-8 w-full rounded-lg';
  const samples: Record<Kind, ReactNode> = {
    ground: null,
    text: (
      <span className="text-2xl leading-8 font-medium" style={{ color: value }}>
        Aa
      </span>
    ),
    fill: (
      <span
        className={`${box} flex items-center justify-center text-sm font-medium`}
        style={{ backgroundColor: value, color: `var(--${role}-foreground, var(--foreground))` }}
      >
        Aa
      </span>
    ),
    edge: <span className={box} style={{ boxShadow: `inset 0 0 0 1px ${value}` }} />,
    ring: (
      <span
        className={box}
        style={{ boxShadow: `0 0 0 1px var(--background), 0 0 0 3px ${value}` }}
      />
    ),
    tone: (
      <span
        className="flex items-center gap-2 text-sm font-medium"
        style={{ color: `var(--${role}-foreground)` }}
      >
        <span className="size-3 rounded-full" style={{ backgroundColor: value }} />
        Aa
      </span>
    ),
  };
  return samples[kind];
};

const Half = ({ theme, children }: { theme: Block; children: ReactNode }) => (
  <span
    className="flex h-20 flex-1 items-center justify-center px-3"
    style={{
      ...(theme as CSSProperties),
      backgroundColor: 'var(--background)',
      color: 'var(--foreground)',
    }}
  >
    {children}
  </span>
);

export const Roles = ({ samples }: { samples: RoleSample[] }) => (
  <div className="not-prose @container my-6">
    <ul className="grid grid-cols-1 gap-x-3 gap-y-4 @md:grid-cols-2 @2xl:grid-cols-3">
      {samples.map(({ role, kind }) => (
        <li key={role} className="flex flex-col gap-2">
          <span
            aria-hidden
            className="flex overflow-hidden rounded-xl shadow-[0_0_0_1px_var(--border)]"
          >
            <Half theme={themes.light}>{sample(role, kind)}</Half>
            <Half theme={themes.dark}>{sample(role, kind)}</Half>
          </span>
          <code className="self-start">--{role}</code>
        </li>
      ))}
    </ul>
  </div>
);
