'use client';

import { Volume2Icon, VolumeIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Slider } from '@/registry/default/ui/slider';

const meters = (loudness: number) => Math.round(loudness / 5);

// A wave lights up as soon as the loudness passes the number in `above`.
const waves = [
  { above: 0, path: 'M159.4 36.5a20 20 0 0 1 0 23' },
  { above: 20, path: 'M169.2 29.6a32 32 0 0 1 0 36.8' },
  { above: 40, path: 'M179 22.8a44 44 0 0 1 0 50.4' },
  { above: 60, path: 'M188.9 15.9a56 56 0 0 1 0 64.2' },
  { above: 80, path: 'M198.7 9a68 68 0 0 1 0 78' },
];

const playBeep = (loudness: number) => {
  const context = new AudioContext();
  const volume = new GainNode(context, { gain: loudness / 500 });
  const tone = new OscillatorNode(context, { frequency: 2400 });
  tone.connect(volume).connect(context.destination);
  tone.addEventListener('ended', () => void context.close());
  tone.start();
  tone.stop(context.currentTime + 0.12);
};

const ScannerDrawing = ({ loudness }: { loudness: number }) => (
  <svg
    aria-hidden="true"
    className="h-24 fill-none stroke-muted-foreground"
    strokeLinecap="round"
    strokeWidth="1.5"
    viewBox="100 0 118 96"
  >
    <rect className="fill-background" height="64" rx="8" width="34" x="107" y="16" />
    <rect
      className="fill-muted"
      height="28"
      rx="3.5"
      strokeWidth="1"
      width="23"
      x="112.5"
      y="21.5"
    />
    <path d="M117 30v11M120.5 30v11M124 30v11M127.5 30v11M131 30v11" strokeLinecap="butt" />
    <circle cx="124" cy="64" r="6" />
    {waves.map(({ above, path }) => (
      <path
        className={`transition-[stroke] ${loudness > above ? '' : 'stroke-foreground/12'}`}
        d={path}
        key={path}
        strokeWidth="2"
      />
    ))}
  </svg>
);

export function Slider29() {
  const [loudness, setLoudness] = useState(60);

  return (
    <Card className="w-full max-w-82">
      <div className="mx-3 mt-3 grid place-items-center rounded-lg bg-muted">
        <ScannerDrawing loudness={loudness} />
      </div>
      <CardHeader>
        <CardTitle>Scanner beep</CardTitle>
        <CardAction className="font-medium text-sm tabular-nums">{loudness}%</CardAction>
      </CardHeader>
      <CardPanel>
        <div className="flex items-center gap-3 text-muted-foreground">
          <VolumeIcon aria-hidden="true" className="size-4 shrink-0" />
          <Slider
            className="min-w-0 flex-1 **:data-[slot=slider-control]:min-w-0!"
            getAriaLabel={() => 'Loudness of the beep'}
            onValueChange={(value) => setLoudness(Number(value))}
            step={5}
            value={loudness}
          />
          <Volume2Icon aria-hidden="true" className="size-4 shrink-0" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {loudness > 0 ? `You hear it from ${meters(loudness)} m away` : 'The scanner is silent'}
          </p>
          <Button onClick={() => playBeep(loudness)} size="sm" variant="outline">
            Try it
          </Button>
        </div>
      </CardPanel>
    </Card>
  );
}
