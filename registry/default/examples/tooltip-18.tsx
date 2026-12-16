'use client';

import { useState } from 'react';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Switch } from '@/registry/default/ui/switch';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const groups = [
  {
    name: 'Deliveries',
    alerts: [
      { id: 'late', name: 'Late parcels', last: 'Last time: Friday 11 December, PO-48207' },
      { id: 'arrived', name: 'Arrived parcels', last: 'Last time: today at 9:10' },
      { id: 'changed', name: 'Changed dates', last: 'Last time: Monday 7 December' },
    ],
  },
  {
    name: 'Server rooms',
    alerts: [
      { id: 'heat', name: 'Over 27 °C', last: 'Not since August' },
      { id: 'power', name: 'Power cut', last: 'Not since March' },
      { id: 'space', name: 'Rack almost full', last: 'Last time: Thursday 3 December, rack A3' },
    ],
  },
];

type AlertProps = {
  alert: (typeof groups)[number]['alerts'][number];
  on: boolean;
  onChange: (on: boolean) => void;
};

// The label alone is enough for the choice. The tooltip only adds when the alert last came.
const Alert = ({ alert: { last, name }, on, onChange }: AlertProps) => (
  <Field className="min-h-11 flex-row items-center gap-4 border-t py-2 first:border-t-0">
    <FieldLabel className="flex-1">{name}</FieldLabel>
    <Tooltip>
      <TooltipTrigger render={<Switch checked={on} onCheckedChange={onChange} />} />
      <TooltipPopup side="left" sideOffset={8}>
        {last}
      </TooltipPopup>
    </Tooltip>
  </Field>
);

export function Tooltip18() {
  const [chosen, setChosen] = useState(['arrived', 'heat', 'power']);

  const change = (id: string, on: boolean) =>
    setChosen((ids) => (on ? [...ids, id] : ids.filter((other) => other !== id)));

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 pb-3">
        <TooltipProvider>
          {groups.map(({ alerts, name }) => (
            <Fieldset key={name}>
              <FieldsetLegend className="font-normal text-muted-foreground text-xs leading-4">
                {name}
              </FieldsetLegend>
              <div>
                {alerts.map((alert) => (
                  <Alert
                    alert={alert}
                    key={alert.id}
                    on={chosen.includes(alert.id)}
                    onChange={(on) => change(alert.id, on)}
                  />
                ))}
              </div>
            </Fieldset>
          ))}
        </TooltipProvider>
      </CardPanel>
    </Card>
  );
}
