'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';

type State = 'loading' | 'slow' | 'failed' | 'again' | 'ready';
type Step = { state: State; after: number };
type Shelf = { name: string; bins: number };
type Site = {
  name: string;
  shelves: Shelf[];
  columns: string;
  steps: Partial<Record<State, Step>>;
};

const leeds: Site = {
  name: 'Leeds',
  shelves: [
    { name: 'B1', bins: 18 },
    { name: 'B2', bins: 16 },
    { name: 'B3', bins: 14 },
    { name: 'B4', bins: 20 },
    { name: 'B5', bins: 12 },
    { name: 'B6', bins: 16 },
    { name: 'B7', bins: 18 },
    { name: 'B8', bins: 15 },
    { name: 'B9', bins: 13 },
  ],
  columns: 'grid-cols-3',
  steps: { loading: { state: 'ready', after: 4000 } },
};

// Cork goes quiet the first time and answers when people try again.
const cork: Site = {
  name: 'Cork',
  shelves: [
    { name: 'B1', bins: 14 },
    { name: 'B2', bins: 12 },
    { name: 'B3', bins: 16 },
    { name: 'B4', bins: 14 },
  ],
  columns: 'grid-cols-2',
  steps: {
    loading: { state: 'slow', after: 2500 },
    slow: { state: 'failed', after: 2500 },
    again: { state: 'ready', after: 2500 },
  },
};

const binsOf = ({ shelves }: Site) => shelves.reduce((sum, { bins }) => sum + bins, 0);

const Shelves = ({ shelves, columns }: Site) => (
  <dl className={`grid w-full auto-rows-fr gap-2 self-stretch ${columns}`}>
    {shelves.map(({ name, bins }) => (
      <div className="flex flex-col justify-center rounded-lg bg-muted px-3" key={name}>
        <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
        <dd className="font-medium text-sm tabular-nums leading-5">
          {bins}
          <span className="@max-xs:sr-only"> bins</span>
        </dd>
      </div>
    ))}
  </dl>
);

const Failed = ({ name, onRetry }: { name: string; onRetry: () => void }) => (
  <div className="flex flex-col items-center text-center text-sm">
    <p className="font-medium text-destructive-foreground">{name} does not answer</p>
    <p className="mt-0.5 text-muted-foreground">We tried for 20 seconds</p>
    <Button className="mt-3" onClick={onRetry} variant="outline">
      Try again
    </Button>
  </div>
);

type ContentProps = { site: Site; state: State; onRetry: () => void };

const Content = ({ site, state, onRetry }: ContentProps) => {
  if (state === 'failed') return <Failed name={site.name} onRetry={onRetry} />;
  if (state === 'ready') return <Shelves {...site} />;
  const label =
    state === 'slow' ? `Still waiting for ${site.name}` : `Loading ${binsOf(site)} bins`;
  return <Loader label={label} showLabel />;
};

const SitePanel = ({ site, first }: { site: Site; first: State }) => {
  const [state, setState] = useState(first);
  const { name, shelves, steps } = site;
  const step = steps[state];
  const spoken: Partial<Record<State, string>> = {
    failed: `${name} does not answer`,
    ready: `${binsOf(site)} bins in ${name}`,
  };

  useEffect(() => {
    if (step === undefined) return undefined;
    const next = window.setTimeout(() => setState(step.state), step.after);
    return () => window.clearTimeout(next);
  }, [step]);

  return (
    <FramePanel className="p-0">
      <div className="flex h-12 items-center justify-between border-b px-4 text-sm">
        <p className="font-medium">{name}</p>
        <p className="text-muted-foreground">
          {shelves.at(0)?.name} to {shelves.at(-1)?.name}
        </p>
      </div>
      <div className="grid h-54 place-items-center p-3">
        <Content onRetry={() => setState('again')} site={site} state={state} />
      </div>
      <output className="sr-only">{spoken[state]}</output>
    </FramePanel>
  );
};

export function Loader12() {
  const [round, setRound] = useState(0);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-3 py-0 ps-4 pe-2">
        <FrameTitle>Stock by shelf</FrameTitle>
        <p className="ms-auto text-muted-foreground text-sm @max-2xs:hidden">2 sites</p>
        <Button
          className="@max-2xs:ms-auto"
          onClick={() => setRound(round + 1)}
          size="sm"
          variant="outline"
        >
          Refresh
        </Button>
      </FrameHeader>
      {/* A new key starts both sites from the beginning. */}
      <div className="grid grid-cols-2 gap-1 @max-xl:grid-cols-1" key={round}>
        <SitePanel first="loading" site={leeds} />
        <SitePanel first={round === 0 ? 'failed' : 'loading'} site={cork} />
      </div>
    </Frame>
  );
}
