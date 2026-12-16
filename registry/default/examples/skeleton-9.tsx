'use client';

import { XIcon } from 'lucide-react';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { Skeleton } from '@/registry/default/ui/skeleton';

const server = { name: 'Rack server, 2U', front: 'drives', height: 'h-12.5' } as const;

// A patch panel and the fans have nothing to look up, so nobody can pick them.
const passive = [
  { id: 'patch', front: 'ports', height: 'h-6' },
  { id: 'fans', front: 'fans', height: 'h-25.5' },
] as const;

const devices = [
  {
    id: 'server-14',
    ...server,
    place: 'Units 14–15',
    serial: 'SN-204812',
    support: 'Until June 2029',
    check: '9 December 2026',
  },
  {
    id: 'server-12',
    ...server,
    place: 'Units 12–13',
    serial: 'SN-204813',
    support: 'Until June 2029',
    check: '9 December 2026',
  },
  {
    id: 'firewall',
    name: 'Firewall',
    front: 'bar',
    height: 'h-6',
    place: 'Unit 11',
    serial: 'SN-198340',
    support: 'Until March 2028',
    check: '2 December 2026',
  },
  {
    id: 'server-9',
    ...server,
    place: 'Units 9–10',
    serial: 'SN-187025',
    support: 'Until May 2027',
    check: '24 November 2026',
  },
] as const;

const facts = [
  { id: 'serial', name: 'Serial', bar: 'w-17' },
  { id: 'support', name: 'Support', bar: 'w-24' },
  { id: 'check', name: 'Last check', bar: 'w-27' },
] as const;

type Device = (typeof devices)[number];
type DeviceId = Device['id'];
type Step = 'held' | 'asking' | 'here';

const answerTime = 1400;
const restartTime = 3000;

const along = (count: number, step: number) =>
  Array.from({ length: count }, (_, place) => place * step);

const fronts = {
  ports: {
    height: 8,
    drawing: (
      <path
        d={along(24, 9)
          .map((x) => `M${x + 4} 4h.01`)
          .join('')}
        strokeLinecap="square"
        strokeWidth="5"
      />
    ),
  },
  bar: { height: 8, drawing: <path d="M3 4h74" strokeLinecap="round" strokeWidth="4" /> },
  drives: {
    height: 26,
    drawing: (
      <path
        className="fill-background"
        d={along(12, 18)
          .map((x) => `M${x + 1} 1h13v24h-13z`)
          .join('')}
      />
    ),
  },
  fans: {
    height: 54,
    drawing: along(4, 54).map((x) => (
      <g key={x}>
        <circle className="fill-background" cx={x + 27} cy="27" r="25" />
        <circle cx={x + 27} cy="27" r="4" strokeWidth="6" />
      </g>
    )),
  },
};

const Front = ({ front }: { front: keyof typeof fronts }) => (
  <svg
    aria-hidden="true"
    className="w-[86%] fill-none stroke-foreground/24 in-data-checked:stroke-primary/40"
    viewBox={`0 0 216 ${fronts[front].height}`}
  >
    {fronts[front].drawing}
  </svg>
);

const Light = ({ restarting }: { restarting: boolean }) => (
  <>
    <span
      aria-hidden="true"
      className={`size-1.5 rounded-full ${restarting ? 'bg-warning' : 'bg-success'}`}
    />
    <span className="sr-only">{restarting ? 'restarting' : 'running'}</span>
  </>
);

const Rail = () => (
  <div
    aria-hidden="true"
    className="w-3.5 shrink-0 rounded-sm bg-[radial-gradient(circle,--alpha(var(--color-foreground)/24%)_1.5px,transparent_1.5px)] bg-muted bg-size-[100%_20px]"
  />
);

const slot = 'flex shrink-0 items-center justify-between rounded-sm border bg-muted px-2.5';

const PassiveRow = ({ front, height }: (typeof passive)[number]) => (
  <div aria-hidden="true" className={`${slot} ${height}`}>
    <Front front={front} />
  </div>
);

type DeviceRowProps = { device: Device; restarting: boolean };

const DeviceRow = ({ device, restarting }: DeviceRowProps) => (
  <RadioPrimitive.Root
    className={`cursor-pointer outline-none transition-colors hover:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-primary data-checked:bg-primary/5 ${slot} ${device.height}`}
    value={device.id}
  >
    <span className="sr-only">
      {device.name}, {device.place.toLowerCase()},
    </span>
    <Front front={device.front} />
    <Light restarting={restarting} />
  </RadioPrimitive.Root>
);

type RackProps = {
  picked: DeviceId | null;
  restarting: DeviceId | null;
  rackRef: RefObject<HTMLDivElement | null>;
  onPick: (id: DeviceId | null) => void;
};

const Rack = ({ picked, restarting, rackRef, onPick }: RackProps) => (
  <div className="flex flex-col gap-3">
    <p className="flex h-9 items-center gap-2 px-4 text-muted-foreground text-sm">
      <span className="font-semibold text-foreground">Rack B3</span>
      Dublin, Hall 1
    </p>
    <div className="flex flex-1 gap-0.5 rounded-xl border bg-background p-2">
      <Rail />
      <RadioGroupPrimitive
        aria-label="Device"
        className="flex min-w-0 flex-1 flex-col gap-0.5"
        onValueChange={onPick}
        ref={rackRef}
        value={picked}
      >
        {passive.map((part) => (
          <PassiveRow key={part.id} {...part} />
        ))}
        {devices.map((device) => (
          <DeviceRow device={device} key={device.id} restarting={device.id === restarting} />
        ))}
      </RadioGroupPrimitive>
      <Rail />
    </div>
  </div>
);

const Picture = ({ front }: Pick<Device, 'front'>) => (
  <div className="grid h-38.5 place-items-center rounded-md bg-muted">
    <div className="flex w-4/5 justify-center rounded-sm border bg-background py-4">
      <Front front={front} />
    </div>
  </div>
);

const Facts = ({ device, loaded }: { device: Device; loaded: boolean }) => (
  <CardPanel aria-busy={!loaded}>
    {loaded ? <Picture front={device.front} /> : <Skeleton className="h-38.5 rounded-md" />}
    <dl className="pt-3.5 text-sm">
      {facts.map(({ id, name, bar }) => (
        <div className="flex h-7 items-center justify-between gap-3" key={id}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="tabular-nums">
            {loaded ? device[id] : <Skeleton className={`h-2.5 rounded-full ${bar}`} />}
          </dd>
        </div>
      ))}
    </dl>
  </CardPanel>
);

type DeviceCardProps = {
  device: Device;
  step: Step;
  restarting: DeviceId | null;
  onRestart: (id: DeviceId) => void;
  onClose: () => void;
};

const DeviceCard = ({ device, step, restarting, onRestart, onClose }: DeviceCardProps) => (
  <Card>
    <CardHeader>
      <CardTitle>{device.name}</CardTitle>
      <CardDescription>{device.place}</CardDescription>
      <CardAction>
        <Button
          aria-label="Close"
          className="-me-1.5 -mt-1"
          onClick={onClose}
          size="icon-sm"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </CardAction>
    </CardHeader>
    <Facts device={device} loaded={step === 'here'} />
    <CardFooter className="*:flex-1">
      <Button variant="outline">Open a ticket</Button>
      <Button
        focusableWhenDisabled
        loading={restarting === device.id}
        onClick={() => onRestart(device.id)}
        variant="outline"
      >
        Restart
      </Button>
    </CardFooter>
  </Card>
);

// As tall as the card, so nothing moves when people close it.
const NoDevice = () => (
  <p className="grid min-h-99 place-items-center rounded-2xl border border-dashed text-muted-foreground text-sm">
    Pick a device in the rack
  </p>
);

const useFacts = () => {
  // The bars stay until the first press, so there is time to look at them.
  const [step, setStep] = useState<Step>('held');

  useEffect(() => {
    if (step !== 'asking') return undefined;
    const answer = window.setTimeout(() => setStep('here'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  return [step, setStep] as const;
};

const useRestart = () => {
  const [restarting, setRestarting] = useState<DeviceId | null>(null);

  useEffect(() => {
    if (restarting === null) return undefined;
    const answer = window.setTimeout(() => setRestarting(null), restartTime);
    return () => window.clearTimeout(answer);
  }, [restarting]);

  return [restarting, setRestarting] as const;
};

export function Skeleton9() {
  const [picked, setPicked] = useState<DeviceId | null>('server-14');
  const [step, setStep] = useFacts();
  const [restarting, setRestarting] = useRestart();
  const rack = useRef<HTMLDivElement>(null);
  const device = devices.find(({ id }) => id === picked);

  const pick = (id: DeviceId | null) => {
    setPicked(id);
    setStep('asking');
  };

  const close = () => {
    rack.current?.querySelector<HTMLElement>('[data-checked]')?.focus();
    setPicked(null);
  };

  const load = () => {
    setPicked(picked ?? 'server-14');
    setStep(step === 'held' ? 'here' : 'asking');
  };

  return (
    <div className="@container flex w-full max-w-2xl flex-col items-center gap-4">
      <div className="grid w-full max-w-82 @xl:max-w-none @xl:grid-cols-2 gap-5">
        <Rack onPick={pick} picked={picked} rackRef={rack} restarting={restarting} />
        {device ? (
          <DeviceCard
            device={device}
            onClose={close}
            onRestart={setRestarting}
            restarting={restarting}
            step={step}
          />
        ) : (
          <NoDevice />
        )}
      </div>
      <Button onClick={load} size="sm" variant="outline">
        {step === 'held' ? 'Show it loaded' : 'Load it again'}
      </Button>
      <output className="sr-only">
        {step === 'here' ? 'The facts of the device are here' : 'Getting the facts of the device'}
      </output>
    </div>
  );
}
