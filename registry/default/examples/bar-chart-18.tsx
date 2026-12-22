'use client';

import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

// The votes of the others. Yours comes on top.
const others = { 'Over the ear': 110, 'In the ear': 65, 'One ear only': 36 };
const headsets = Object.keys(others);
const all = Object.values(others).reduce((sum, votes) => sum + votes, 1);

const resultsOf = (picked: string) =>
  Object.entries(others).map(([headset, count]) => {
    const votes = headset === picked ? count + 1 : count;
    return { headset, votes, share: Math.round((votes / all) * 100), mine: headset === picked };
  });

// A letter takes about 6 px, and the name keeps 10 px free on both sides.
const roomFor = (name: string) => name.length * 6 + 20;

const chartOf = (picked: string) => {
  const results = resultsOf(picked);

  return defineChart(
    ({ width }) => {
      const isInside = ({ share, headset }: (typeof results)[number]) =>
        (share / 100) * width > roomFor(headset);
      // White is only for a name that is all on the dark bar. When the bar is too short, its name
      // stands next to it.
      const isWhite = (row: (typeof results)[number]) => row.mine && isInside(row);
      const isNextTo = (row: (typeof results)[number]) => row.mine && !isInside(row);

      return {
        marks: [
          decorative(
            barX(results, {
              x: () => 100,
              y: 'headset',
              fill: 'var(--chart-petrol)',
              fillOpacity: 0.08,
              maxThickness: 32,
              radius: 5,
            })
          ),
          barX(results, {
            x: 'share',
            y: 'headset',
            fill: ({ mine }) => (mine ? 'var(--chart-petrol)' : 'var(--chart-soft)'),
            maxThickness: 32,
            radius: 5,
          }),
          decorative(
            text(results, {
              x: (row) => (isNextTo(row) ? row.share : 0),
              y: 'headset',
              text: 'headset',
              anchor: 'start',
              dx: 10,
              fill: (row) => (isWhite(row) ? 'var(--color-white)' : 'var(--foreground)'),
              fontSize: 12,
              fontWeight: 500,
            })
          ),
          decorative(
            text(results, {
              x: () => 100,
              y: 'headset',
              text: ({ share }) => `${share}%`,
              anchor: 'end',
              dx: -10,
              fontSize: 12,
              fontWeight: 500,
            })
          ),
        ],
        scales: {
          x: { scale: scaleLinear().domain([0, 100]), axis: false },
          y: { scale: () => scaleBand<string>().padding(0.1), axis: false },
        },
        margin: 0,
      };
    },
    {
      focus: 'group-y',
      focusRing: false,
      tooltip: {
        use: tooltip,
        items: [
          { field: 'headset', label: 'Headset' },
          { field: 'votes', label: 'Votes' },
        ],
      },
    }
  );
};

const Results = ({ picked }: { picked: string }) => {
  const definition = useMemo(() => chartOf(picked), [picked]);
  const spoken = resultsOf(picked).map(({ headset, share }) => `${headset} ${share}%`);

  return (
    <Chart
      ariaLabel={`Votes: ${spoken.join(', ')}`}
      definition={definition}
      height={112}
      initialWidth={286}
    />
  );
};

const Choices = ({ picked, onPick }: { picked: string; onPick: (headset: string) => void }) => (
  <RadioGroup
    aria-label="Headset"
    className="h-28 content-center"
    onValueChange={(value) => onPick(`${value}`)}
    value={picked}
  >
    {headsets.map((headset) => (
      <Label key={headset}>
        <Radio value={headset} />
        {headset}
      </Label>
    ))}
  </RadioGroup>
);

export function BarChart18() {
  const [picked, setPicked] = useState('In the ear');
  const [voted, setVoted] = useState(true);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Which headset do you want?</CardTitle>
        <CardDescription aria-live="polite">
          {voted ? `You picked ${picked}` : 'Pick one'}
        </CardDescription>
      </CardHeader>
      <CardPanel>
        {voted ? <Results picked={picked} /> : <Choices onPick={setPicked} picked={picked} />}
      </CardPanel>
      <CardFooter>
        <CardDescription>{all} votes</CardDescription>
        <Button onClick={() => setVoted(!voted)} size="sm" variant="outline">
          {voted ? 'Change' : 'Vote'}
        </Button>
      </CardFooter>
    </Card>
  );
}
