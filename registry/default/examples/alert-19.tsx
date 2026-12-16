'use client';

import { CheckIcon, CircleAlertIcon, ServerIcon, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';

const pause = 20;
const tryMs = 1600;

// Where the middle of each site stands on the map, in percent.
const sites = {
  Dublin: { x: 32, y: 30 },
  Leeds: { x: 79, y: 22 },
  Bristol: { x: 79, y: 77 },
  Cork: { x: 21, y: 77 },
};

type Site = keyof typeof sites;

const siteNames = Object.keys(sites) as Site[];

const links: { from: Site; to: Site; ms: number }[] = [
  { from: 'Dublin', to: 'Leeds', ms: 9 },
  { from: 'Dublin', to: 'Bristol', ms: 8 },
  { from: 'Leeds', to: 'Bristol', ms: 6 },
  { from: 'Dublin', to: 'Cork', ms: 11 },
];

type Step = 'counting' | 'retrying' | 'testing' | 'resting';
type State = { up: boolean; step: Step; seconds: number };

const start: State = { up: false, step: 'counting', seconds: pause };

const countDown = (state: State): State =>
  state.seconds > 1
    ? { ...state, seconds: state.seconds - 1 }
    : { ...state, step: 'retrying', seconds: 0 };

// What comes after each step, and when. A try on its own fails, a press brings the link back.
const plans: Record<Step, { ms: number; next: (state: State) => State } | null> = {
  counting: { ms: 1000, next: countDown },
  retrying: { ms: tryMs, next: () => start },
  testing: { ms: tryMs, next: () => ({ up: true, step: 'resting', seconds: 0 }) },
  resting: null,
};

const useSiteLink = () => {
  const [state, setState] = useState(start);

  useEffect(() => {
    const plan = plans[state.step];
    if (plan === null) return undefined;
    const timer = window.setTimeout(() => setState(plan.next), plan.ms);

    return () => window.clearTimeout(timer);
  }, [state]);

  return { ...state, tryNow: () => setState((before) => ({ ...before, step: 'testing' })) };
};

// The seconds are for the eye only. Read out loud, they would interrupt people every second.
const LinkNote = ({ step, seconds }: Omit<State, 'up'>) => {
  if (step === 'resting') return 'It was down for 3 minutes';
  if (step === 'testing') return 'Trying now';

  return (
    <>
      <span aria-hidden="true">
        {step === 'retrying' ? (
          'Trying now'
        ) : (
          <>
            Next try in{' '}
            <span className="inline-block w-[2ch] text-end tabular-nums">{seconds}</span>{' '}
            {seconds === 1 ? 'second' : 'seconds'}
          </>
        )}
      </span>
      <span className="sr-only">We try again every {pause} seconds</span>
    </>
  );
};

type LinkAlertProps = State & { onTry: () => void };

const LinkAlert = ({ up, step, seconds, onTry }: LinkAlertProps) => {
  const trying = step === 'retrying' || step === 'testing';

  return (
    <Alert variant={up ? 'success' : 'error'}>
      {up ? <CheckIcon aria-hidden="true" /> : <CircleAlertIcon aria-hidden="true" />}
      <AlertTitle className="tabular-nums">
        {up ? 'Link to Cork back at 14:05' : 'Link to Cork lost at 14:02'}
      </AlertTitle>
      <AlertDescription className="block">
        <LinkNote seconds={seconds} step={step} />
      </AlertDescription>
      <AlertAction>
        {/* The button keeps its focus while a try runs, also when nobody pressed it. */}
        <Button focusableWhenDisabled loading={trying} onClick={onTry} size="xs" variant="ghost">
          {up ? 'Test again' : 'Try now'}
        </Button>
      </AlertAction>
    </Alert>
  );
};

const Line = ({ from, to, down }: { from: Site; to: Site; down: boolean }) => (
  <line
    className={down ? 'stroke-destructive' : 'stroke-foreground/24'}
    strokeDasharray={down ? '4 4' : undefined}
    strokeWidth="1.5"
    x1={`${sites[from].x}%`}
    x2={`${sites[to].x}%`}
    y1={`${sites[from].y}%`}
    y2={`${sites[to].y}%`}
  />
);

const Speed = ({ from, to, ms, down }: { from: Site; to: Site; ms: number; down: boolean }) => (
  <li
    className={`absolute -translate-x-1/2 -translate-y-1/2 ${down ? '' : 'bg-(--map) px-2 @max-xs:opacity-0'}`}
    style={{
      left: `${(sites[from].x + sites[to].x) / 2}%`,
      top: `${(sites[from].y + sites[to].y) / 2}%`,
    }}
  >
    <span className="sr-only">
      {from} to {to}:{' '}
    </span>
    {down ? (
      <span className="flex size-5.5 items-center justify-center rounded-full border border-destructive bg-background text-destructive">
        <XIcon aria-hidden="true" className="size-3.5" />
        <span className="sr-only">down</span>
      </span>
    ) : (
      `${ms} ms`
    )}
  </li>
);

const SiteBox = ({ site, down }: { site: Site; down: boolean }) => (
  <span
    aria-hidden="true"
    className={`absolute flex h-9 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2 rounded-lg border bg-background font-medium text-sm shadow-xs/5 @max-xs:w-18 ${down ? 'text-muted-foreground' : ''}`}
    style={{ left: `${sites[site].x}%`, top: `${sites[site].y}%` }}
  >
    <ServerIcon className="size-3.5 text-muted-foreground @max-xs:hidden" />
    {site}
  </span>
);

// The speeds cover the line behind them, so the ground is a solid gray.
const SiteMap = ({ up }: { up: boolean }) => {
  const isDown = (site: Site) => site === 'Cork' && !up;

  return (
    <div className="relative h-60 rounded-lg bg-(--map) [--map:color-mix(in_srgb,var(--background),var(--foreground)_4%)]">
      <svg aria-hidden="true" className="absolute inset-0 size-full">
        {links.map(({ from, to }) => (
          <Line down={isDown(to)} from={from} key={`${from} ${to}`} to={to} />
        ))}
      </svg>
      <ul
        aria-label="Links"
        className="whitespace-nowrap text-muted-foreground text-xs tabular-nums"
      >
        {links.map((link) => (
          <Speed key={`${link.from} ${link.to}`} {...link} down={isDown(link.to)} />
        ))}
      </ul>
      {siteNames.map((site) => (
        <SiteBox down={isDown(site)} key={site} site={site} />
      ))}
    </div>
  );
};

export function Alert19() {
  const { tryNow, ...link } = useSiteLink();

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background">
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <p className="font-semibold">Links between sites</p>
        <p aria-live="polite" className="whitespace-nowrap text-muted-foreground text-sm">
          {link.up ? 4 : 3} of 4 up
        </p>
      </div>
      <div className="flex flex-col gap-3 px-4 pb-4">
        <LinkAlert {...link} onTry={tryNow} />
        <SiteMap up={link.up} />
      </div>
    </div>
  );
}
