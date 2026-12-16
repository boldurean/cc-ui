'use client';

import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

const sendingMs = 1000;

const facts = [
  { name: 'Deliver to', value: 'Dublin, Hall 1' },
  { name: 'Needed by', value: 'Friday, 18 December' },
  { name: 'Sign-offs', value: 'Yours is enough under €1,000' },
];

const results = {
  approve: 'Approved at 09:26',
  return: 'Sent back to Anton',
};

type Decision = keyof typeof results;

const Asker = () => (
  <div className="flex items-center gap-3 border-t py-3.5">
    <Avatar aria-hidden="true">
      <AvatarFallback className="bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300">
        AK
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">Anton Klymko</p>
      <p className="text-muted-foreground text-xs tabular-nums leading-4">
        Asked for them at 09:12
      </p>
    </div>
  </div>
);

type AnswersProps = {
  sending: Decision | null;
  isBack: boolean;
  onDecide: (decision: Decision) => void;
};

const Answers = ({ sending, isBack, onDecide }: AnswersProps) => (
  <>
    <Button
      className="flex-1"
      disabled={sending === 'approve'}
      loading={sending === 'return'}
      onClick={() => onDecide('return')}
      variant="outline"
    >
      Send back
    </Button>
    <Button
      autoFocus={isBack}
      className="flex-1"
      disabled={sending === 'return'}
      loading={sending === 'approve'}
      onClick={() => onDecide('approve')}
    >
      Approve
    </Button>
  </>
);

export function Button54() {
  const [sending, setSending] = useState<Decision | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [isBack, setIsBack] = useState(false);

  useEffect(() => {
    if (sending === null) return undefined;
    const timer = window.setTimeout(() => {
      setDecision(sending);
      setSending(null);
    }, sendingMs);
    return () => window.clearTimeout(timer);
  }, [sending]);

  const undo = () => {
    setDecision(null);
    setIsBack(true);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>PO-48222</CardTitle>
        <CardDescription>40 power cable sets from Hartmann</CardDescription>
        <CardAction className="font-semibold text-base tabular-nums leading-5">€500.00</CardAction>
      </CardHeader>
      <CardPanel className="pb-2">
        <Asker />
        <dl className="text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex min-h-12 items-center justify-between gap-4 border-t" key={name}>
              <dt className="shrink-0 text-muted-foreground">{name}</dt>
              <dd className="text-balance text-right tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <p
          aria-live="polite"
          className={decision === null ? 'sr-only' : 'flex-1 px-3 text-muted-foreground text-sm'}
        >
          {decision === null ? '' : results[decision]}
        </p>
        {decision === null ? (
          <Answers isBack={isBack} onDecide={setSending} sending={sending} />
        ) : (
          <Button aria-label="Undo, decide again" autoFocus onClick={undo} variant="outline">
            Undo
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
