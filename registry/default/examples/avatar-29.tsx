'use client';

import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Spinner } from '@/registry/default/ui/spinner';

// A plain person shape stands in for a real photo. The gray is half clear, so it fits light and dark.
const photo = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64' fill='gray'><path fill-opacity='.2' d='M0 0h64v64H0z'/><g fill-opacity='.56'><circle cx='32' cy='25' r='11'/><path d='M10 64c0-13 9-22 22-22s22 9 22 22z'/></g></svg>"
)}`;

const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
};

const facts = [
  { term: 'Arrive', value: 'Thursday, 08:00' },
  { term: 'Place', value: 'Dublin, Hall 2' },
  { term: 'Work', value: 'Rack A4, 2 servers' },
];

const states = {
  here: { src: photo, note: 'Photo' },
  none: { src: undefined, note: 'No photo' },
  loading: { src: undefined, note: <Spinner aria-label="The photo loads" /> },
};

type Step = 'held' | 'loading' | 'here';
type VisitorProps = { person: (typeof people)[keyof typeof people]; state: keyof typeof states };

const loadTime = 1600;

const Visitor = ({ person: { initials, name, tone }, state }: VisitorProps) => (
  <li className="flex flex-col items-center gap-2 text-center">
    <Avatar aria-hidden="true" className="font-semibold [--avatar-size:--spacing(16)]">
      <AvatarImage alt="" src={states[state].src} />
      <AvatarFallback className={tone}>{initials}</AvatarFallback>
    </Avatar>
    <div>
      <p className="font-medium text-sm leading-5 @max-2xs:text-xs">{name}</p>
      <p
        aria-live="polite"
        className="flex h-6 items-center justify-center text-muted-foreground text-xs"
      >
        {states[state].note}
      </p>
    </div>
  </li>
);

const Facts = () => (
  <dl className="text-sm">
    {facts.map(({ term, value }) => (
      <div className="flex h-11 items-center justify-between gap-4 border-t px-4" key={term}>
        <dt className="text-muted-foreground">{term}</dt>
        <dd className="tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

export function Avatar29() {
  // The photo waits for the first press, so there is time to look at the initials.
  const [step, setStep] = useState<Step>('held');

  useEffect(() => {
    if (step !== 'loading') return undefined;
    const timer = window.setTimeout(() => setStep('here'), loadTime);
    return () => window.clearTimeout(timer);
  }, [step]);

  return (
    <div className="flex w-full max-w-82 flex-col items-center gap-4">
      <Frame className="@container w-full">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
          <FrameTitle id="thursday">Who comes on Thursday</FrameTitle>
          <p className="text-muted-foreground text-sm @max-2xs:hidden">3 people</p>
        </FrameHeader>
        <FramePanel className="p-0">
          <ul aria-labelledby="thursday" className="grid grid-cols-3 px-1 pt-7 pb-5">
            <Visitor person={people.tim} state="here" />
            <Visitor person={people.fergal} state="none" />
            <Visitor person={people.anton} state={step === 'here' ? 'here' : 'loading'} />
          </ul>
          <Facts />
        </FramePanel>
      </Frame>
      <Button
        onClick={() => setStep(step === 'held' ? 'here' : 'loading')}
        size="sm"
        variant="outline"
      >
        {step === 'held' ? 'Show the photo' : 'Load it again'}
      </Button>
    </div>
  );
}
