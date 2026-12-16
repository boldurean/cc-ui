'use client';

import { useEffect, useState } from 'react';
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
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'wiping-laptops';
const secondsToStop = 9;

const serials = ['SN-5520-0017', 'SN-5520-0018', 'SN-5520-0023', 'SN-5520-0031'];
const laptops = `${serials.length} laptops`;

const steps = {
  ready: {
    note: 'Nothing is wiped yet',
    action: `Wipe ${laptops}`,
    variant: 'destructive-outline',
  },
  waiting: { note: 'You can still cancel', action: 'Cancel', variant: 'outline' },
  wiping: { note: 'Keep them plugged in', action: `Wipe ${laptops}`, variant: 'outline' },
  wiped: { note: 'Ready to hand out', action: 'Start over', variant: 'outline' },
} as const;

type Step = keyof typeof steps;

const closeToast = () => toastManager.close(toastId);

// The number has a place of its own, so the words around it stand still. A screen reader hears the
// whole time once and not a new number every second.
const countdown = (seconds: number) => (
  <>
    <span aria-hidden="true">
      Wiping {laptops} in{' '}
      <span className="inline-block w-2.5 text-center tabular-nums">{seconds}</span>{' '}
      {seconds === 1 ? 'second' : 'seconds'}
    </span>
    <span className="sr-only">
      Wiping {laptops} in {secondsToStop} seconds
    </span>
  </>
);

// However the toast goes, by the button, a swipe or Escape, nothing is wiped.
const showCountdown = (onCancel: () => void) =>
  toastManager.add({
    id: toastId,
    type: undefined,
    title: countdown(secondsToStop),
    description: 'After that their files are gone',
    timeout: 0,
    // An update nods by default. A number that counts down stays still.
    data: { rootProps: { style: { animation: 'none' } } },
    actionProps: { children: 'Cancel', onClick: closeToast },
    onClose: onCancel,
  });

const showWiping = () =>
  toastManager.add({
    id: toastId,
    type: 'loading',
    title: `Wiping ${laptops}`,
    description: 'Keep them plugged in',
    data: undefined,
    actionProps: undefined,
    onClose: undefined,
  });

const showWiped = () =>
  toastManager.add({
    id: toastId,
    type: 'success',
    title: `${laptops} are wiped`,
    description: 'Ready to hand out',
    timeout: 5000,
  });

const useWipe = () => {
  const [step, setStep] = useState<Step>('ready');
  const [seconds, setSeconds] = useState(secondsToStop);

  useEffect(() => {
    if (step !== 'waiting') return undefined;

    const timer = setTimeout(() => {
      const left = seconds - 1;
      setSeconds(left);
      if (left > 0) {
        toastManager.update(toastId, { title: countdown(left) });
        return;
      }
      setStep('wiping');
      showWiping();
    }, 1000);

    return () => clearTimeout(timer);
  }, [step, seconds]);

  useEffect(() => {
    if (step !== 'wiping') return undefined;

    const timer = setTimeout(() => {
      setStep('wiped');
      showWiped();
    }, 2500);

    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => closeToast, []);

  const start = () => {
    setSeconds(secondsToStop);
    setStep('waiting');
    showCountdown(() => setStep('ready'));
  };
  const startOver = () => {
    closeToast();
    setStep('ready');
  };
  const press = { ready: start, waiting: closeToast, wiping: undefined, wiped: startOver };

  return { step, onPress: press[step] };
};

const Laptop = ({ serial, isWiped }: { serial: string; isWiped: boolean }) => (
  <li className="flex flex-col items-center gap-2 rounded-lg bg-muted px-2 py-4 text-muted-foreground text-xs leading-4 tabular-nums">
    <svg
      aria-hidden="true"
      className="fill-background stroke-muted-foreground"
      height="52"
      viewBox="0 0 80 52"
      width="80"
    >
      <rect height="38" rx="4" width="55" x="12.5" y="2.5" />
      <rect
        className="fill-muted stroke-foreground/24"
        height="30"
        rx="1.5"
        width="47"
        x="16.5"
        y="6.5"
      />
      <path d="M4.5 40.5h71v2a6 6 0 0 1-6 6h-59a6 6 0 0 1-6-6Z" strokeLinejoin="round" />
      <path className="fill-muted" d="M33 40.5h14v1a2 2 0 0 1-2 2H35a2 2 0 0 1-2-2Z" />
      {isWiped && (
        <path
          className="fill-none stroke-success"
          d="m34.5 22 4 4 7.5-8"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      )}
    </svg>
    <p>
      {serial}
      {isWiped && <span className="sr-only">, wiped</span>}
    </p>
  </li>
);

export function Toast24() {
  const { step, onPress } = useWipe();
  const { note, action, variant } = steps[step];

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Back from floor 2</CardTitle>
        <CardAction className="text-muted-foreground text-sm">{laptops}</CardAction>
      </CardHeader>
      <CardPanel>
        <ul className="grid grid-cols-2 gap-2">
          {serials.map((serial) => (
            <Laptop isWiped={step === 'wiped'} key={serial} serial={serial} />
          ))}
        </ul>
      </CardPanel>
      <CardFooter className="@max-xs:min-h-14">
        <CardDescription aria-live="polite">{note}</CardDescription>
        <Button
          focusableWhenDisabled
          loading={step === 'wiping'}
          onClick={onPress}
          variant={variant}
        >
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
