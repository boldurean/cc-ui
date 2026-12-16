'use client';

import { ClockIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'stock-count-leeds';

const parts = [
  { id: 'patch', name: 'Patch cable, 3 m', listed: 340 },
  { id: 'fiber', name: 'Fiber cable, 3 m', listed: 96 },
  { id: 'ssd', name: 'SSD, 960 GB', listed: 18 },
  { id: 'nuts', name: 'Cage nuts, 100', listed: 2410 },
];

type Part = (typeof parts)[number];
type Counts = Record<string, string>;

const firstCounts: Counts = { patch: '338', fiber: '96', ssd: '17' };

// The first try meets a dead line, every later one gets through.
const steps = {
  ready: { note: 'Not sent yet', action: 'Send count', next: 'trying' },
  trying: { note: 'Not sent yet', action: 'Send count', next: 'trying' },
  offline: { note: 'Offline, saved on this device', action: 'Try again', next: 'sending' },
  sending: { note: 'Not sent yet', action: 'Send count', next: 'sending' },
  online: { note: 'Not sent yet', action: 'Send count', next: 'sending' },
} as const;

type Step = keyof typeof steps;

const countOf = (counts: Counts, id: string) => counts[id] ?? '';
const isWaiting = (counts: Counts, sent: Counts, id: string) =>
  countOf(counts, id) !== countOf(sent, id);
const waitingIn = (counts: Counts, sent: Counts) =>
  parts.filter(({ id }) => isWaiting(counts, sent, id)).length;

const changes = (count: number) => `${count} ${count === 1 ? 'change' : 'changes'}`;
const offlineTitle = (count: number) => `Offline, ${changes(count)} waiting`;

const showSending = (count: number) =>
  toastManager.add({
    id: toastId,
    type: 'loading',
    title: `Sending ${changes(count)}`,
    description: undefined,
    timeout: 0,
    actionProps: undefined,
  });

const showOffline = (count: number, onRetry: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'warning',
    title: offlineTitle(count),
    description: 'Keep counting, nothing is lost',
    timeout: 0,
    actionProps: { children: 'Try again', onClick: onRetry },
  });

const showSent = (count: number) =>
  toastManager.add({
    id: toastId,
    type: 'success',
    title: `${changes(count)} sent`,
    description: undefined,
    timeout: 5000,
    actionProps: undefined,
  });

const useStockCount = () => {
  const [counts, setCounts] = useState(firstCounts);
  const [sent, setSent] = useState<Counts>({});
  const [step, setStep] = useState<Step>('ready');
  const waiting = waitingIn(counts, sent);

  // Typing starts the wait again, so the newest counts go out.
  useEffect(() => {
    if (step !== 'trying' && step !== 'sending') return undefined;

    showSending(waiting);
    const finish = {
      trying: () => {
        setStep('offline');
        showOffline(waiting, () => setStep('sending'));
      },
      sending: () => {
        setStep('online');
        setSent(counts);
        showSent(waiting);
      },
    };
    const timer = setTimeout(finish[step], 1500);

    return () => clearTimeout(timer);
  }, [step, counts, waiting]);

  useEffect(() => () => toastManager.close(toastId), []);

  const count = (id: string, text: string) => {
    const next = { ...counts, [id]: text.replace(/\D/g, '').slice(0, 5) };
    const nextWaiting = waitingIn(next, sent);
    setCounts(next);
    if (step === 'offline' && nextWaiting !== waiting)
      toastManager.update(toastId, { title: offlineTitle(nextWaiting) });
  };

  return { counts, sent, step, waiting, count, send: () => setStep(steps[step].next) };
};

type RowProps = {
  part: Part;
  counted: string;
  waits: boolean;
  onCount: (text: string) => void;
};

const PartRow = ({ part: { name, listed }, counted, waits, onCount }: RowProps) => (
  <TableRow>
    <TableCell className="whitespace-normal py-1.5">
      <p className="font-medium leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4 @sm:hidden">
        {listed.toLocaleString('en')} in the list
      </p>
    </TableCell>
    <TableCell className="text-right text-muted-foreground @max-sm:hidden">
      {listed.toLocaleString('en')}
    </TableCell>
    <TableCell className="w-px py-1.5">
      <div className="flex items-center justify-end gap-2">
        <span className={waits ? 'text-muted-foreground' : 'invisible'}>
          <ClockIcon aria-hidden="true" className="size-3.5" />
          <span className="sr-only">Waits to be sent</span>
        </span>
        <Input
          aria-label={`Counted, ${name}`}
          autoComplete="off"
          className="w-16 *:text-right"
          inputMode="numeric"
          onValueChange={onCount}
          size="sm"
          value={counted}
        />
      </div>
    </TableCell>
  </TableRow>
);

export function Toast23() {
  const { counts, sent, step, waiting, count, send } = useStockCount();
  const { note, action } = steps[step];
  const counted = parts.filter(({ id }) => countOf(counts, id) !== '').length;

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Stock count, Leeds</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {counted} of {parts.length}
          <span className="@max-xs:hidden"> counted</span>
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Stock count, Leeds">
          <TableHeader>
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead className="text-right @max-sm:hidden">In the list</TableHead>
              <TableHead className="text-right">Counted</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map((part) => (
              <PartRow
                counted={countOf(counts, part.id)}
                key={part.id}
                onCount={(text) => count(part.id, text)}
                part={part}
                waits={isWaiting(counts, sent, part.id)}
              />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 @max-sm:min-h-13">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {step === 'online' && waiting === 0 ? 'All sent' : note}
        </p>
        <Button
          disabled={waiting === 0}
          focusableWhenDisabled
          loading={step === 'trying' || step === 'sending'}
          onClick={send}
        >
          {action}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
