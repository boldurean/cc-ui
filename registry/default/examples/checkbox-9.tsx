'use client';

import { useState } from 'react';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

const fields = [
  { name: 'street', label: 'Street', example: '12 Canal Road' },
  { name: 'town', label: 'Town', example: 'Cork' },
];

export function Checkbox9() {
  const [same, setSame] = useState(true);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Bill for PO-48213</CardTitle>
      </CardHeader>
      <CardPanel>
        <Label className="gap-2.5">
          <Checkbox checked={same} onCheckedChange={setSame} />
          The bill goes to the same address
        </Label>
        <div aria-live="polite" className="ps-7 text-muted-foreground text-sm sm:ps-6.5">
          {same && <p className="pt-1 leading-5">4 Dock Lane, Dublin</p>}
        </div>
        <Collapsible open={!same}>
          {/* Closed fields stay in the page, so a typed address is not lost. */}
          <CollapsiblePanel className="-mx-1 -mb-1" keepMounted>
            <div className="flex flex-col gap-3 px-1 pt-4 pb-1">
              {fields.map(({ name, label, example }) => (
                <Field key={name} name={name}>
                  <FieldLabel>{label}</FieldLabel>
                  <Input placeholder={example} />
                </Field>
              ))}
            </div>
          </CollapsiblePanel>
        </Collapsible>
      </CardPanel>
    </Card>
  );
}
