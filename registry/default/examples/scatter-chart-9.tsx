'use client';

import { defineChart, dot, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Slider } from '@/registry/default/ui/slider';

const first = 2020;
const last = 2026;
const step = 900;

const sites = [
  {
    site: 'Dublin',
    people: [210, 240, 290, 330, 360, 395, 420],
    tickets: [340, 355, 372, 360, 338, 322, 310],
  },
  {
    site: 'Leeds',
    people: [160, 170, 205, 230, 246, 262, 280],
    tickets: [190, 205, 236, 262, 271, 268, 260],
  },
  {
    site: 'Bristol',
    people: [90, 104, 131, 150, 171, 190, 210],
    tickets: [168, 172, 180, 176, 162, 150, 141],
  },
  {
    site: 'Cork',
    people: [30, 42, 64, 86, 108, 131, 150],
    tickets: [72, 81, 96, 104, 98, 90, 84],
  },
];

// The size of a circle is its area, so the radius grows with the square root.
const radiusOf = ({ people }: { people: number }) => Math.sqrt(people) * 1.6;

const chartOf = (year: number) => {
  const now = sites.map(({ site, people, tickets }) => ({
    site,
    people: people.at(year - first) ?? 0,
    tickets: tickets.at(year - first) ?? 0,
  }));

  return defineChart({
    svgAnimation: { duration: 600, easing: 'ease-in-out' },
    marks: [
      dot(now, {
        x: 'people',
        y: 'tickets',
        key: 'site',
        r: radiusOf,
        fillOpacity: 0.24,
        stroke: 'var(--chart-petrol)',
        strokeWidth: 1.5,
      }),
      decorative(
        text(now, {
          x: 'people',
          y: 'tickets',
          text: 'site',
          key: 'site',
          // Above the circle, because the name of a small one is wider than the circle.
          dy: (site) => -radiusOf(site) - 10,
          fontSize: 12,
          fontWeight: 500,
        })
      ),
    ],
    scales: {
      x: {
        scale: scaleLinear().domain([0, 500]),
        axis: { label: 'People at the site', ticks: { count: 5 } },
      },
      y: {
        scale: scaleLinear().domain([0, 450]),
        grid: true,
        axis: { label: 'Tickets', ticks: { count: 4 } },
      },
    },
    tooltip: { use: tooltip, items: [{ field: 'site', label: 'Site' }, 'x', 'y'] },
  });
};

/** The year on show. It goes on by itself while it plays, and stops at the last one. */
const useYears = () => {
  const [year, setYear] = useState(last);
  const [started, setStarted] = useState(false);
  const playing = started && year < last;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setYear(year + 1), step);
    return () => clearTimeout(timer);
  }, [playing, year]);

  const toggle = () => {
    setStarted(!playing);
    if (!playing && year === last) setYear(first);
  };
  const pick = (picked: number) => {
    setStarted(false);
    setYear(picked);
  };

  return { year, playing, toggle, pick };
};

export function ScatterChart9() {
  const { year, playing, toggle, pick } = useYears();
  const definition = useMemo(() => chartOf(year), [year]);

  return (
    <div className="grid w-full gap-4">
      <Chart
        ariaLabel={`People and tickets at four sites in ${year}`}
        definition={definition}
        height={300}
      />
      <div className="flex items-center gap-4">
        <Button onClick={toggle} size="sm" variant="outline">
          {playing ? <PauseIcon /> : <PlayIcon />}
          {playing ? 'Pause' : 'Play'}
        </Button>
        <Slider
          aria-label="Year"
          className="flex-1"
          max={last}
          min={first}
          onValueChange={(value) => pick(Number(value))}
          value={year}
        />
        <span className="font-medium text-sm tabular-nums">{year}</span>
      </div>
    </div>
  );
}
