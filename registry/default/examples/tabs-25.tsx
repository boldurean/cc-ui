import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

// The last bar is the one that still grows: this hour, today, this week.
const spans = [
  {
    bars: [
      { count: 2, name: '8:00' },
      { count: 5, name: '9:00' },
      { count: 3, name: '10:00' },
      { count: 4, name: '11:00' },
      { count: 0, name: '12:00' },
      { count: 4, name: '13:00' },
    ],
    dates: 'Today, 15 December',
    label: 'Day',
    value: 'day',
  },
  {
    bars: [
      { count: 24, name: 'Wed' },
      { count: 31, name: 'Thu' },
      { count: 22, name: 'Fri' },
      { count: 0, name: 'Sat' },
      { count: 0, name: 'Sun' },
      { count: 33, name: 'Mon' },
      { count: 18, name: 'Tue' },
    ],
    dates: '9 to 15 December',
    label: 'Week',
    value: 'week',
  },
  {
    bars: [
      { count: 142, name: '18 Nov' },
      { count: 117, name: '25 Nov' },
      { count: 155, name: '2 Dec' },
      { count: 128, name: '9 Dec' },
    ],
    dates: '18 Nov to 15 Dec',
    label: 'Month',
    value: 'month',
  },
];

type Span = (typeof spans)[number];

const Bars = ({ bars }: { bars: Span['bars'] }) => {
  const most = Math.max(...bars.map(({ count }) => count));

  return (
    <ul className="flex gap-2">
      {bars.map(({ count, name }) => (
        <li className="group min-w-0 flex-1" key={name}>
          <div aria-hidden="true" className="flex h-24 items-end">
            <div
              className="min-h-0.5 w-full rounded-sm bg-input group-last:bg-primary"
              style={{ height: `${(count / most) * 100}%` }}
            />
          </div>
          <p className="mt-1.5 whitespace-nowrap text-center text-muted-foreground text-xs leading-4 tabular-nums group-last:text-foreground">
            {name}
            <span className="sr-only">, {count} parcels</span>
          </p>
        </li>
      ))}
    </ul>
  );
};

const SpanPanel = ({ bars, dates, value }: Span) => (
  <TabsPanel className="flex flex-col gap-4" value={value}>
    <div className="flex items-baseline justify-between gap-2">
      <p className="font-bold text-4xl tabular-nums leading-10 tracking-tight">
        {bars.reduce((sum, { count }) => sum + count, 0)}
        <span className="sr-only"> parcels</span>
      </p>
      <p className="text-muted-foreground text-sm">{dates}</p>
    </div>
    <Bars bars={bars} />
  </TabsPanel>
);

export function Tabs25() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader className="gap-y-0.5">
        <CardTitle id="parcels-received">Parcels received</CardTitle>
        <CardDescription>Dublin, 8 Dock Road</CardDescription>
      </CardHeader>
      <CardPanel>
        <Tabs className="gap-4" defaultValue="week">
          <TabsList aria-labelledby="parcels-received" className="min-w-full">
            {spans.map(({ label, value }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
          {spans.map((span) => (
            <SpanPanel key={span.value} {...span} />
          ))}
        </Tabs>
      </CardPanel>
    </Card>
  );
}
