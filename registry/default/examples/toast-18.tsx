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
import { Textarea } from '@/registry/default/ui/textarea';
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'signed-out-soon';
const minute = 60_000;
const draft =
  'Hi Fergal, the switch on floor 2 had no power. I turned it on again at 13:40. Can you check if';

const closeToast = () => toastManager.close(toastId);

// However the toast goes, by the button, a swipe or Escape, somebody is there.
const showWarning = (minutes: number, onStay: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'warning',
    priority: 'high',
    title: 'You will be signed out soon',
    description: `In ${minutes === 1 ? 'one minute' : 'two minutes'}. Your draft is saved.`,
    timeout: 0,
    actionProps: { children: 'Stay signed in', onClick: closeToast },
    onClose: onStay,
  });

const showSignedOut = (onSignIn: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'info',
    title: 'You are signed out',
    description: 'Your draft is saved.',
    timeout: 0,
    actionProps: {
      children: 'Sign in',
      onClick: () => {
        closeToast();
        onSignIn();
      },
    },
    onClose: undefined,
  });

// The minutes that are left. Without a number somebody is there, and at zero the time is up.
const useSignOut = () => {
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    if (minutes === null || minutes === 0) return undefined;

    const stay = () => setMinutes(null);
    const timer = setTimeout(() => {
      const left = minutes - 1;
      setMinutes(left);
      return left === 0 ? showSignedOut(stay) : showWarning(left, stay);
    }, minute);

    return () => clearTimeout(timer);
  }, [minutes]);

  useEffect(() => closeToast, []);

  const stepAway = () => {
    setMinutes(2);
    showWarning(2, () => setMinutes(null));
  };

  const signIn = () => {
    closeToast();
    setMinutes(null);
  };

  return { signedOut: minutes === 0, signIn, stepAway };
};

export function Toast18() {
  const { signedOut, signIn, stepAway } = useSignOut();

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>No network on floor 2</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Draft</CardAction>
      </CardHeader>
      <CardPanel>
        <Textarea aria-label="Your answer" defaultValue={draft} readOnly={signedOut} />
      </CardPanel>
      <CardFooter>
        <CardDescription>{signedOut ? 'You are signed out' : 'Draft saved'}</CardDescription>
        <Button onClick={signedOut ? signIn : stepAway} variant="outline">
          {signedOut ? 'Sign in' : 'Step away'}
        </Button>
      </CardFooter>
    </Card>
  );
}
