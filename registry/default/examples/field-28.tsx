'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Switch } from '@/registry/default/ui/switch';

const firstLimit = 28;
const rowClassName = 'flex-row items-center justify-between gap-4 px-4 py-4';

export function Field28() {
  const [alerts, setAlerts] = useState(true);
  const [limit, setLimit] = useState<number | null>(firstLimit);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Server room, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">21 °C now</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Field className={rowClassName}>
          <div className="min-w-0">
            <FieldLabel className="leading-5 sm:leading-5">
              Alert when a rack is too warm
            </FieldLabel>
            <FieldDescription aria-live="polite" className="@max-sm:min-h-8">
              {alerts ? 'Tim Collins and Anton Klymko get an email.' : 'Nobody gets an email.'}
            </FieldDescription>
          </div>
          <Switch checked={alerts} onCheckedChange={setAlerts} />
        </Field>
        <Field className={`border-t ${rowClassName}`} disabled={!alerts}>
          <div className="min-w-0">
            <FieldLabel className="leading-5 sm:leading-5">Alert above</FieldLabel>
            <FieldDescription>Safe range 18 to 27 °C</FieldDescription>
          </div>
          <NumberField
            className="w-20 shrink-0"
            locale="en"
            max={45}
            min={18}
            onValueChange={setLimit}
            onValueCommitted={(next) => setLimit(next ?? firstLimit)}
            value={limit}
          >
            <NumberFieldGroup>
              <NumberFieldInput className="pe-1.5 text-right" />
              <span className="flex items-center pe-3 text-muted-foreground">°C</span>
            </NumberFieldGroup>
          </NumberField>
        </Field>
      </FramePanel>
    </Frame>
  );
}
