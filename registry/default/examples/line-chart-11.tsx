'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { motion } from '@tanstack/charts/motion';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { RendererChart } from '@/registry/default/ui/charts';

const second = 1000;
const seen = 40;
const renderer = motion({ initial: false });

// Stands in for the values your server sends.
const loadAt = (time: number) =>
  Math.round(52 + Math.sin(time / 6) * 18 + Math.sin(time * 1.7) * 6 + Math.sin(time / 2.3) * 8);

const chartOf = (now: number) => {
  // Two values more than people see, so the line never ends inside of the chart while it rolls.
  const values = Array.from({ length: seen + 3 }, (_, index) => {
    const time = now - seen - 2 + index;
    return { time, load: loadAt(time) };
  });

  return defineChart({
    clip: true,
    keyboard: false,
    motion: {
      path: { update: 'rolling', x: 'shift', y: 'reproject', fallback: 'snap' },
      transition: { type: 'tween', duration: second, easing: 'linear' },
    },
    marks: [
      areaY(values, {
        x: 'time',
        y1: 0,
        y2: 'load',
        key: 'time',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.12,
      }),
      lineY(values, { x: 'time', y: 'load', key: 'time', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: { scale: scaleLinear().domain([now - seen, now - 1]), axis: false },
      y: {
        scale: scaleLinear().domain([0, 100]),
        grid: true,
        axis: { ticks: { count: 4, format: (load) => `${load}%` } },
      },
    },
  });
};

/** Counts the seconds while it runs. */
const useSeconds = (running: boolean) => {
  const [now, setNow] = useState(100);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setNow((time) => time + 1), second);
    return () => clearInterval(timer);
  }, [running]);

  return now;
};

export function LineChart11() {
  const [running, setRunning] = useState(true);
  const now = useSeconds(running);
  const definition = useMemo(() => chartOf(now), [now]);

  return (
    <div className="grid w-full gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          SRV-04 <span className="font-medium text-foreground tabular-nums">{loadAt(now)}%</span>
        </p>
        <Button onClick={() => setRunning(!running)} size="sm" variant="outline">
          {running ? <PauseIcon /> : <PlayIcon />}
          {running ? 'Pause' : 'Go on'}
        </Button>
      </div>
      <RendererChart
        ariaLabel="Load of SRV-04 in the last 40 seconds"
        definition={definition}
        height={200}
        renderer={renderer}
      />
    </div>
  );
}
