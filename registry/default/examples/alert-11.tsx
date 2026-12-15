'use client';

import { CheckIcon, WifiOffIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const tryMs = 1600;

const NewPrices = ({ supplier, count }: { supplier: string; count: number }) => (
  <FramePanel className="flex items-center gap-3 px-4 py-3.5 text-sm">
    <CheckIcon aria-hidden="true" className="size-4 text-muted-foreground" />
    <p className="flex-1 font-medium">{supplier}</p>
    <p className="text-muted-foreground tabular-nums">{count} new prices</p>
  </FramePanel>
);

type NoAnswerProps = { trying: boolean; onTry: () => void };

const NoAnswer = ({ trying, onTry }: NoAnswerProps) => (
  <Alert className="gap-x-3 px-4" variant="error">
    <WifiOffIcon aria-hidden="true" />
    <AlertTitle>Hartmann does not answer</AlertTitle>
    <AlertDescription>
      We asked four times since 12:40. Until it answers you see the prices from yesterday.
      <div className="flex flex-wrap gap-1.5">
        <Button loading={trying} onClick={onTry} size="sm" variant="outline">
          Try again
        </Button>
        <Button size="sm" variant="ghost">
          Write to Hartmann
        </Button>
      </div>
    </AlertDescription>
  </Alert>
);

export function Alert11() {
  const [trying, setTrying] = useState(false);
  const [answered, setAnswered] = useState(false);

  const tryAgain = () => {
    setTrying(true);
    window.setTimeout(() => {
      setTrying(false);
      setAnswered(true);
    }, tryMs);
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Supplier prices</FrameTitle>
        <p className="text-muted-foreground text-sm">Today, 14:20</p>
      </FrameHeader>
      <NewPrices count={86} supplier="Northlink" />
      <div aria-live="polite" className="mt-1 rounded-xl bg-background">
        {answered ? (
          <NewPrices count={112} supplier="Hartmann" />
        ) : (
          <NoAnswer onTry={tryAgain} trying={trying} />
        )}
      </div>
      <FrameFooter aria-live="polite" className="px-4 py-3 text-muted-foreground text-sm">
        {answered ? 'All prices are from today' : 'We ask again at 14:45'}
      </FrameFooter>
    </Frame>
  );
}
