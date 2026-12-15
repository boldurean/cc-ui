'use client';

import { BellIcon, TriangleAlertIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Alert, AlertTitle } from '@/registry/default/ui/alert';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Switch } from '@/registry/default/ui/switch';

const states = {
  on: {
    Icon: BellIcon,
    look: 'border-transparent bg-muted dark:bg-muted',
    told: 'Omar is told if it gets warm.',
    name: 'Stays on',
    until: 'Until you turn it off',
  },
  off: {
    Icon: TriangleAlertIcon,
    look: 'border-transparent bg-warning/16 text-warning-foreground dark:bg-warning/16 [&>svg]:text-warning-foreground',
    told: 'No one is told if it gets warm.',
    name: 'Turns back on',
    until: 'Today, 12:00',
  },
};

export function Switch10() {
  const id = useId();
  const [on, setOn] = useState(false);
  const { Icon, look, told, name, until } = states[on ? 'on' : 'off'];

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id={id}>Server room alarm</CardTitle>
        <CardDescription>Dublin, rings above 27 °C</CardDescription>
        <CardAction>
          <Switch aria-labelledby={id} checked={on} onCheckedChange={setOn} />
        </CardAction>
      </CardHeader>
      <CardPanel className="grid gap-4">
        <Alert className={look}>
          <Icon aria-hidden="true" />
          <AlertTitle className="font-normal">
            <p>{told}</p>
            <p>120 servers are in there.</p>
          </AlertTitle>
        </Alert>
        <dl className="flex justify-between gap-4 text-sm">
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="text-end font-medium">{until}</dd>
        </dl>
      </CardPanel>
    </Card>
  );
}
