'use client';

import { ChevronDownIcon, ChevronUpIcon, ThermometerIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

// As tall as the header and the footer together, so the panel between them starts out closed.
const peek = '14rem';

const safe = { from: 18, to: 27 };

// In °C, one every two hours, from yesterday 10:30 until now.
const readings = [23.6, 24.6, 25.4, 25, 24.2, 23.2, 22.6, 22.1, 21.8, 21.7, 22.2, 23, 24];
const now = readings.at(-1) ?? safe.from;

const steps = readings.length - 1;
const degrees = safe.to - safe.from;

// How far below the upper limit the line runs. Before the first reading and after the last one it
// goes on flat.
const depthAt = (index: number) => safe.to - (readings.at(Math.max(index, 0)) ?? now);

// A soft curve through all readings. Each handle follows the readings on both sides of it.
const curve = readings
  .slice(1)
  .map((_, index) => {
    const next = index + 1;
    const start = depthAt(index) + (depthAt(next) - depthAt(index - 1)) / 6;
    const end = depthAt(next) - (depthAt(next + 1) - depthAt(index)) / 6;
    return `C${index + 1 / 3} ${start} ${index + 2 / 3} ${end} ${next} ${depthAt(next)}`;
  })
  .join('');

const line = `M0 ${depthAt(0)}${curve}`;
const alarm = 26;

type RoomProps = { warned: boolean };

// The line stretches with the drawer. The dot is a plain element, so it stays round.
const Curve = ({ warned }: RoomProps) => (
  <div className="relative h-full flex-1 rounded-md bg-muted">
    <svg
      className="size-full overflow-visible"
      fill="none"
      preserveAspectRatio="none"
      viewBox={`0 0 ${steps} ${degrees}`}
    >
      {warned && (
        <path
          className="stroke-warning"
          d={`M0 ${safe.to - alarm}h${steps}`}
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
        />
      )}
      <path
        className="stroke-primary"
        d={line}
        strokeLinecap="round"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
    <span
      className="absolute right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-popover bg-primary"
      style={{ top: `${(depthAt(steps) / degrees) * 100}%` }}
    />
  </div>
);

const Chart = ({ warned }: RoomProps) => (
  <div
    aria-hidden="true"
    className="flex flex-col gap-1 text-muted-foreground text-xs leading-4 tabular-nums"
    dir="ltr"
  >
    <div className="flex h-16.5 gap-2.5">
      <Curve warned={warned} />
      <div className="flex w-5 flex-col justify-between">
        <span>{safe.to}°</span>
        <span>{safe.from}°</span>
      </div>
    </div>
    <div className="me-7.5 flex justify-between">
      <span>Yesterday, 10:30</span>
      <span>Now</span>
    </div>
  </div>
);

const Facts = ({ warned }: RoomProps) => {
  const facts = {
    Warmest: '25 °C at 14:30',
    Humidity: '45%',
    Door: 'Closed at 9:12',
    Warning: warned ? `At ${alarm} °C` : 'Off',
  };

  return (
    <dl aria-live="polite" className="text-sm">
      {Object.entries(facts).map(([name, value]) => (
        <div className="flex h-9 items-center justify-between gap-4 border-t" key={name}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
};

type RoomHeaderProps = { expanded: boolean; onToggle: () => void };

const RoomHeader = ({ expanded, onToggle }: RoomHeaderProps) => {
  const Icon = expanded ? ChevronDownIcon : ChevronUpIcon;

  return (
    <DrawerHeader className="relative">
      <DrawerTitle className="pe-8">Server room, Dublin</DrawerTitle>
      <DrawerDescription>
        Safe is {safe.from} to {safe.to} °C
      </DrawerDescription>
      <div className="mt-2 flex items-center justify-between">
        <p className="font-bold text-2xl leading-8 tracking-tight tabular-nums">{now} °C</p>
        <Badge size="lg" variant="success">
          Safe
        </Badge>
      </div>
      {/* The same as a pull on the bar, for a keyboard or a mouse. */}
      <Button
        aria-expanded={expanded}
        aria-label={expanded ? 'Show less' : 'Show more'}
        className="absolute end-4 top-4"
        onClick={onToggle}
        size="icon"
        variant="ghost"
      >
        <Icon aria-hidden="true" />
      </Button>
    </DrawerHeader>
  );
};

export function Drawer30() {
  const [expanded, setExpanded] = useState(false);
  const [warned, setWarned] = useState(false);

  return (
    <Drawer
      onSnapPointChange={(point) => setExpanded(point === 1)}
      snapPoint={expanded ? 1 : peek}
      snapPoints={[peek, 1]}
    >
      <DrawerTrigger render={<Button variant="outline" />}>
        <ThermometerIcon aria-hidden="true" />
        Server room
      </DrawerTrigger>
      <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
        <RoomHeader expanded={expanded} onToggle={() => setExpanded(!expanded)} />
        <DrawerPanel className="flex flex-col gap-4">
          {/* Empty room at the top, so nothing of the chart looks out while the drawer is low. */}
          <div className="pt-3">
            <p className="sr-only">
              Since yesterday, 10:30, the room was between 22 and 25 °C warm
            </p>
            <Chart warned={warned} />
          </div>
          <Facts warned={warned} />
        </DrawerPanel>
        <DrawerFooter className="flex-row *:flex-1" variant="bare">
          <DrawerClose render={<Button size="lg" variant="outline" />}>Close</DrawerClose>
          <Button onClick={() => setWarned(!warned)} size="lg">
            {warned ? 'Stop the warning' : `Warn me at ${alarm} °C`}
          </Button>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
