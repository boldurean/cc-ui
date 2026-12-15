'use client';

import { BellOffIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Toggle } from '@/registry/default/ui/toggle';

export function Toggle10() {
  const [muted, setMuted] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server room</CardTitle>
        <CardDescription>Dublin, hall 1</CardDescription>
        <CardAction className="h-5 gap-1.5 font-medium text-sm text-warning-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-warning" />
          Too warm
        </CardAction>
      </CardHeader>
      <CardPanel className="flex items-end justify-between gap-4">
        <div>
          <p className="font-semibold text-3xl tabular-nums leading-9">24.6 °C</p>
          <p className="text-muted-foreground text-sm">The limit is 24 °C</p>
        </div>
        <Toggle
          aria-label="Mute the alarm"
          onPressedChange={setMuted}
          pressed={muted}
          variant="outline"
        >
          <BellOffIcon aria-hidden="true" />
          Mute
        </Toggle>
      </CardPanel>
      <CardFooter className="py-2.5">
        <CardDescription aria-live="polite">
          {muted ? 'No message for Tim and Michael' : 'Tim and Michael get a message'}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
