'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input16() {
  const [name, setName] = useState('Michael Lever');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Who opens the server room?</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input autoComplete="off" onValueChange={setName} required value={name} />
        </Field>
        <Field>
          <FieldLabel className="w-full justify-between">
            Phone
            <span className="font-normal text-muted-foreground text-xs">Optional</span>
          </FieldLabel>
          <Input autoComplete="off" placeholder="e.g. +353 1 496 0147" type="tel" />
          <FieldDescription>Tim calls if nobody is at the door</FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button variant="outline">Cancel</Button>
        <Button disabled={name.trim() === ''}>Add person</Button>
      </CardFooter>
    </Card>
  );
}
