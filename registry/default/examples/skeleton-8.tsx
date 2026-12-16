'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Skeleton } from '@/registry/default/ui/skeleton';

const answerTime = 1800;
const drives = Array.from({ length: 8 }, (_, drive) => 16.5 + drive * 13);

const ServerFront = () => (
  <svg
    aria-label="Front of the server with eight drives"
    className="w-36 fill-background stroke-muted-foreground"
    role="img"
    viewBox="0 0 144 48"
  >
    <rect height="44" rx="3" strokeWidth="1.5" width="142" x="1" y="2" />
    <path d="M11 2v44M133 2v44" />
    {drives.map((x) => (
      <rect className="fill-muted" height="31" key={x} rx="1" width="10" x={x} y="8.5" />
    ))}
    <circle className="fill-muted-foreground stroke-none" cx="125.5" cy="14" r="2" />
    <circle className="fill-muted-foreground stroke-none" cx="125.5" cy="22" r="2" />
    <path d="M123 34h5" strokeLinecap="round" strokeWidth="1.5" />
  </svg>
);

const PartSkeleton = () => (
  <Card aria-busy="true" className="w-full max-w-54">
    <CardPanel className="p-4 pb-3">
      <Skeleton className="h-38 rounded-md" />
      <div className="flex flex-col gap-0.5 px-1 pt-3.5">
        <div className="flex h-5 items-center">
          <Skeleton className="h-2.5 w-26 rounded-full" />
        </div>
        <div className="flex h-4 items-center">
          <Skeleton className="h-2 w-11 rounded-full" />
        </div>
      </div>
      <div className="flex h-10 items-center justify-between px-1">
        <Skeleton className="h-3.5 w-14 rounded-full" />
        <Skeleton className="h-2 w-15 rounded-full" />
      </div>
    </CardPanel>
    <CardFooter>
      <Skeleton className="h-9 flex-1 rounded-lg [--skeleton-highlight:--alpha(var(--color-white)/32%)] sm:h-8" />
    </CardFooter>
  </Card>
);

const Part = () => {
  const [added, setAdded] = useState(false);

  return (
    <Card className="w-full max-w-54">
      <CardPanel className="p-4 pb-3">
        <div className="grid h-38 place-items-center rounded-md bg-muted">
          <ServerFront />
        </div>
        <div className="flex flex-col gap-0.5 px-1 pt-3.5">
          <p className="font-medium text-sm leading-5">Rack server, 2U</p>
          <p className="text-muted-foreground text-xs leading-4">SR-220</p>
        </div>
        <div className="flex h-10 items-center justify-between px-1">
          <p className="font-semibold tabular-nums">€5,800</p>
          <p className="text-muted-foreground text-xs">3 in stock</p>
        </div>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button onClick={() => setAdded(!added)} variant={added ? 'outline' : 'default'}>
          {added ? 'Remove from order' : 'Add to order'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export function Skeleton8() {
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    if (loaded) return undefined;
    const answer = window.setTimeout(() => setLoaded(true), answerTime);
    return () => window.clearTimeout(answer);
  }, [loaded]);

  return (
    <div className="@container flex w-full max-w-md flex-col items-center gap-4">
      <div className="grid w-full justify-items-center gap-4 @sm:grid-cols-2">
        {/* Only a picture of the first state, so screen readers skip it. */}
        <div aria-hidden="true" className="w-full max-w-54 @max-sm:hidden">
          <PartSkeleton />
        </div>
        {loaded ? <Part /> : <PartSkeleton />}
      </div>
      <Button onClick={() => setLoaded(false)} size="sm" variant="outline">
        Load it again
      </Button>
      <output className="sr-only">{loaded ? 'Rack server, 2U is here' : 'Getting the part'}</output>
    </div>
  );
}
