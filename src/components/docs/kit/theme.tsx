import type { CSSProperties, ReactNode } from 'react';
import { blockOf } from '@/components/docs/kit/color-values';
import { FormCard } from '@/components/docs/kit/form-card';
import { Token } from '@/components/docs/kit/states';
import themeCss from '@/registry/default/styles/cc.css?raw';

const swatches = ['bg-primary', 'bg-ring', 'bg-muted-foreground', 'bg-destructive'];

const button =
  'M20 12h88a14 14 0 0 1 14 14v20a14 14 0 0 1 -14 14h-88a14 14 0 0 1 -14 -14v-20a14 14 0 0 1 14 -14z';
const word = 'M30 24h68v24h-68z';

const samples: Record<string, ReactNode> = {
  colors: (
    <span className="flex gap-2">
      {swatches.map((color) => (
        <span className={`size-6 rounded-md ${color}`} key={color} />
      ))}
    </span>
  ),
  typeface: (
    <span className="flex items-baseline gap-3">
      <span className="text-[40px] leading-12 font-semibold tracking-[-0.02em]">Aa</span>
      <span className="font-mono text-xl text-muted-foreground">0O1l</span>
    </span>
  ),
  space: (
    <svg className="w-32 fill-none stroke-ring" viewBox="-0.5 -0.5 128 72">
      <path className="fill-ring/16 stroke-none" d={button + word} fillRule="evenodd" />
      <path className="stroke-foreground" d={button} />
      <path d={word} strokeDasharray="3 3" />
      <path d="M6 66v6M12 66v6M18 66v6M24 66v6M30 66v6M6 69h24" />
    </svg>
  ),
  corners: (
    <svg className="w-24 fill-none stroke-foreground" viewBox="-0.5 -0.5 96 72">
      <path d="M4 70V40A36 36 0 0 1 40 4H92" />
      <path className="opacity-60" d="M12 70V40A28 28 0 0 1 40 12H92" />
      <path className="opacity-36" d="M20 70V40A20 20 0 0 1 40 20H92V70" />
      <path className="stroke-ring" d="M40 34v12M34 40h12" />
    </svg>
  ),
};

export const ThemeSample = ({ of }: { of: string }) => (
  <span aria-hidden="true" className="contents">
    {samples[of]}
  </span>
);

type Look = { name: string; theme: Record<string, string>; note?: string };

export const themeLooks: readonly Look[] = [
  { name: 'As it comes', theme: {}, note: '4 px, corners of 10' },
  { name: 'Denser', theme: { '--spacing': '0.22rem' } },
  { name: 'Sharper', theme: { '--radius': '4px' } },
];

export const linesOf = (theme: Look['theme']) =>
  Object.entries(theme).map(([name, value]) => `${name}: ${value}`);

const corners = blockOf(themeCss, '@theme inline');

const ThemeLook = ({ name, theme, note }: Look) => (
  <li className="mx-auto flex w-full max-w-76 flex-col justify-between gap-3">
    <div aria-hidden="true" inert style={{ ...corners, ...theme } as CSSProperties}>
      <FormCard action="Move server" label="To rack" title="Move a server" value="B2, Dublin" />
    </div>
    <p className="flex flex-col items-start gap-0.5 px-1 text-sm leading-5 text-muted-foreground">
      <strong className="font-medium text-foreground">{name}</strong>
      {note}
      {linesOf(theme).map((line) => (
        <Token key={line}>{line}</Token>
      ))}
    </p>
  </li>
);

export const ThemeLooks = () => (
  <div className="@container my-6 rounded-2xl bg-muted text-foreground">
    <ul className="grid gap-x-3 gap-y-6 p-4 @2xl:grid-cols-3 @2xl:py-5">
      {themeLooks.map((look) => (
        <ThemeLook key={look.name} {...look} />
      ))}
    </ul>
  </div>
);
