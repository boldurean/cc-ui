'use client';

import { CheckIcon, CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/registry/default/ui/card';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const details = [
  { label: 'Model', value: 'SW-480' },
  { label: 'In use since', value: 'May 2023' },
  { label: 'Height', value: '1 unit' },
  { label: 'Warranty until', value: 'May 2028' },
  { label: 'Speed', value: '10 Gbit/s' },
  { label: 'Address', value: '10.20.4.2' },
  { label: 'Goes to', value: 'Rack B5' },
  { label: 'Looked after by', value: 'Tim Collins' },
];

const power = [
  { label: 'Power supply 1', value: '184 W' },
  { label: 'Power supply 2', value: '179 W' },
  { label: 'Together', value: '363 W' },
  { label: 'Most it can take', value: '740 W' },
  { label: 'Fans', value: '4 of 4 run' },
  { label: 'Warmest part', value: '41 °C' },
  { label: 'Spare battery', value: '38 minutes' },
  { label: 'Last power cut', value: '3 October' },
];

const updates = [
  { label: 'Runs now', value: '17.9.4' },
  { label: 'Since', value: '2 December' },
  { label: 'Newest', value: '17.10.1' },
  { label: 'Planned for', value: '20 December' },
  { label: 'Starts at', value: '6:00' },
  { label: 'Takes', value: '12 minutes' },
  { label: 'Ports off meanwhile', value: 'All 48' },
  { label: 'Done by', value: 'Anton Klymko' },
];

const factTabs = [
  { facts: power, label: 'Power', value: 'power' },
  { facts: updates, label: 'Updates', value: 'updates' },
];

type Test = { about: string; dead: number[]; title: string };

// What each test finds: somebody at the rack plugs the cables in again, one by one.
const tests: Test[] = [
  {
    about: 'Check 17 and 32, both cables go to Rack B5',
    dead: [17, 32],
    title: '2 ports have no link',
  },
  { about: 'Check 32, the cable goes to Rack B5', dead: [32], title: '1 port has no link' },
];

const allFine: Test = {
  about: 'Tested just now, nothing to do',
  dead: [],
  title: 'All ports have a link',
};

const wired = 40;
const free = 8;

// 48 ports in four blocks of twelve. The odd ones are on top, the even ones below.
const blocks = [0, 12, 24, 36].map((start) => ({
  ports: [1, 3, 5, 7, 9, 11, 2, 4, 6, 8, 10, 12].map((step) => start + step),
  start,
}));

const lights = {
  dead: 'bg-destructive text-white',
  free: 'border border-input bg-background',
  used: 'bg-muted-foreground/40',
};

const lightOf = (port: number, dead: number[]) => {
  if (dead.includes(port)) return 'dead';
  return port > wired ? 'free' : 'used';
};

const SwitchFront = ({ dead }: { dead: number[] }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-4 gap-x-4 gap-y-3 rounded-lg bg-muted p-4 @max-xl:grid-cols-2 @max-xl:p-3"
  >
    {blocks.map(({ ports, start }) => (
      <div className="grid grid-cols-6 gap-1" key={start}>
        {ports.map((port) => (
          <span
            className={`flex h-6 items-center justify-center rounded-[3px] font-semibold text-[.625rem] tabular-nums max-sm:h-5 ${lights[lightOf(port, dead)]}`}
            key={port}
          >
            {dead.includes(port) && <span className="@max-xs:hidden">{port}</span>}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const Legend = ({ dead }: { dead: number }) => {
  const rows = [
    { count: wired - dead, light: lights.used, word: 'in use' },
    { count: free, light: lights.free, word: 'free' },
    { count: dead, light: lights.dead, word: 'with no link' },
  ];

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground text-xs leading-4 tabular-nums">
      {rows
        .filter(({ count }) => count > 0)
        .map(({ count, light, word }) => (
          <li className="flex items-center gap-1.5" key={word}>
            <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${light}`} />
            {count} {word}
          </li>
        ))}
    </ul>
  );
};

type PortsProps = { onTest: () => void; test: Test; testing: boolean };

const Ports = ({ onTest, test: { about, dead, title }, testing }: PortsProps) => (
  <div className="flex flex-col gap-4 px-5 pt-4">
    <Alert variant={dead.length > 0 ? 'error' : 'success'}>
      {dead.length > 0 ? (
        <CircleAlertIcon aria-hidden="true" />
      ) : (
        <CircleCheckIcon aria-hidden="true" />
      )}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="@max-xl:min-h-10">{about}</AlertDescription>
      <AlertAction>
        <Button loading={testing} onClick={onTest} variant="outline">
          Test again
        </Button>
      </AlertAction>
    </Alert>
    <SwitchFront dead={dead} />
    <Legend dead={dead.length} />
  </div>
);

const Facts = ({ facts }: { facts: typeof details }) => (
  <dl className="grid h-full auto-rows-fr grid-cols-2 gap-px overflow-hidden rounded-b-(--card-corner) bg-border @max-xl:grid-cols-1">
    {facts.map(({ label, value }) => (
      <div
        className="flex items-center justify-between gap-4 bg-background px-5 text-sm"
        key={label}
      >
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="text-right font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

// The count keeps its place when the last port is fine, so the tabs after it stay where they are.
const DeadCount = ({ count }: { count: number }) => (
  <Badge size="sm" variant={count > 0 ? 'error' : 'success'}>
    {count > 0 ? count : <CheckIcon aria-hidden="true" />}
    <span className="sr-only">{count > 0 ? 'with no link' : 'all fine'}</span>
  </Badge>
);

// As high as the ports with their alert, which is the tallest tab at every width.
const panelClassName = 'h-59 flex-none max-sm:h-92 sm:@max-xl:h-79';

const FactPanel = ({ facts, value }: { facts: typeof details; value: string }) => (
  <TabsPanel className={panelClassName} value={value}>
    <Facts facts={facts} />
  </TabsPanel>
);

const useTests = () => {
  const [round, setRound] = useState(0);
  const [testing, setTesting] = useState(false);
  const run = () => {
    setTesting(true);
    setTimeout(() => {
      setRound((last) => last + 1);
      setTesting(false);
    }, 1200);
  };

  return { run, test: tests.at(round) ?? allFine, testing };
};

export function Tabs26() {
  const { run, test, testing } = useTests();

  return (
    <Card className="@container w-full max-w-2xl">
      <CardHeader className="flex flex-wrap justify-between gap-y-0.5 pb-1.5">
        <CardTitle id="core-switch">Core switch, 48 ports</CardTitle>
        <CardDescription>Dublin, Rack B4</CardDescription>
      </CardHeader>
      <Tabs className="gap-0" defaultValue="ports">
        <div className="border-b px-2.5">
          <TabsList aria-labelledby="core-switch" variant="underline">
            <TabsTab value="details">Details</TabsTab>
            <TabsTab value="ports">
              Ports
              <DeadCount count={test.dead.length} />
            </TabsTab>
            {factTabs.map(({ label, value }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        <FactPanel facts={details} value="details" />
        <TabsPanel className={panelClassName} value="ports">
          <Ports onTest={run} test={test} testing={testing} />
        </TabsPanel>
        {factTabs.map(({ facts, value }) => (
          <FactPanel facts={facts} key={value} value={value} />
        ))}
      </Tabs>
    </Card>
  );
}
