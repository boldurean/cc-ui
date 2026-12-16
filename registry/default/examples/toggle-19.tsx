'use client';

import { PauseIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Toggle } from '@/registry/default/ui/toggle';

// One reading a second. The line ends at 72% of the width, the rest is room for what comes after.
const readingsBefore = 21;
const readingsAfter = 8;
const stepWidth = 8;
const width = (readingsBefore + readingsAfter) * stepWidth;
const pointX = readingsBefore * stepWidth;
const startMinute = 14 * 60 + 32;

const degreesAt = (second: number) =>
  24.3 + 0.14 * Math.sin(second * 0.8 + 0.9) + 0.12 * Math.sin(second * 0.11 + 1.2);
const yAt = (second: number) => Math.round((25 - degreesAt(second)) * 60 - 10);

const clockAt = (second: number) => {
  const minutes = startMinute + Math.floor(second / 60);
  return `${Math.floor(minutes / 60) % 24}:${String(minutes % 60).padStart(2, '0')}`;
};

const lineOf = (from: number, to: number, shown: number) =>
  Array.from({ length: (to - from) * 2 + 1 }, (_, half) => from + half / 2)
    .map((second) => `${pointX + (second - shown) * stepWidth},${yAt(second)}`)
    .join(' ');

type LineProps = { shown: number; latest: number; held: boolean };

const Line = ({ shown, latest, held }: LineProps) => (
  <svg
    aria-hidden="true"
    className="w-58 max-w-full fill-none @max-sm:w-full"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox={`0 0 ${width} 64`}
  >
    <path className="stroke-border" d={`M0 63.5H${width}`} />
    <polyline
      className="stroke-azure-500"
      points={lineOf(shown - readingsBefore, shown, shown)}
      strokeWidth="2"
    />
    {held && (
      <>
        <polyline
          className="stroke-muted-foreground/48"
          points={lineOf(shown, Math.min(latest, shown + readingsAfter), shown)}
          strokeDasharray="1 5"
          strokeWidth="2"
        />
        <path className="stroke-foreground" d={`M${pointX} 0V64`} />
      </>
    )}
    <circle
      className="fill-azure-500 stroke-background"
      cx={pointX}
      cy={yAt(shown)}
      r="4"
      strokeWidth="2"
    />
  </svg>
);

export function Toggle19() {
  const [latest, setLatest] = useState(readingsAfter);
  const [heldAt, setHeldAt] = useState<number | null>(0);
  const held = heldAt !== null;
  const shown = heldAt ?? latest;

  useEffect(() => {
    const timer = setInterval(() => setLatest((second) => second + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Temperature, Hall 2</CardTitle>
        <CardAction>
          <Toggle
            onPressedChange={(hold) => setHeldAt(hold ? latest : null)}
            pressed={held}
            variant="outline"
          >
            <PauseIcon aria-hidden="true" />
            Held
          </Toggle>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex items-end justify-between gap-4 @max-sm:flex-col @max-sm:items-stretch">
        <div>
          <p className="whitespace-nowrap font-semibold text-3xl tabular-nums leading-9">
            {degreesAt(shown).toFixed(1)} °C
          </p>
          <p aria-live="polite" className="mt-1.5 flex">
            <Badge variant="secondary">{held ? `Held at ${clockAt(heldAt)}` : 'Live'}</Badge>
          </p>
        </div>
        <Line held={held} latest={latest} shown={shown} />
      </CardPanel>
    </Card>
  );
}
