'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Switch } from '@/registry/default/ui/switch';

const parts = ['Serial numbers', 'Prices', 'Photos of the devices'];

const SavedMark = ({ shown }: { shown: boolean }) => (
  <span
    aria-live="polite"
    className="ms-auto flex items-center gap-1 text-muted-foreground text-xs"
  >
    {shown && (
      <>
        <CheckIcon aria-hidden="true" className="size-3.5 text-success-foreground" />
        <span className="@max-2xs:sr-only">Saved</span>
      </>
    )}
  </span>
);

export function Switch11() {
  const [printed, setPrinted] = useState(['Serial numbers']);
  const [saved, setSaved] = useState('Serial numbers');

  const change = (part: string, on: boolean) => {
    setPrinted((list) => (on ? [...list, part] : list.filter((name) => name !== part)));
    setSaved(part);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Delivery note</CardTitle>
        <CardDescription>What the engineer sees on paper</CardDescription>
      </CardHeader>
      <CardPanel className="pb-2">
        {parts.map((part) => (
          <Field className="h-11 flex-row items-center gap-3 border-t" key={part}>
            <FieldLabel className="font-normal">{part}</FieldLabel>
            <SavedMark shown={saved === part} />
            <Switch checked={printed.includes(part)} onCheckedChange={(on) => change(part, on)} />
          </Field>
        ))}
      </CardPanel>
    </Card>
  );
}
