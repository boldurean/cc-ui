'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const sites = [
  { name: 'Cork', racks: 14 },
  { name: 'Dublin', racks: 22 },
  { name: 'Bristol', racks: 6 },
];

type Site = (typeof sites)[number];

type QuestionProps = {
  site: Site;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTurnOff: () => void;
};

const Question = ({ site: { name, racks }, open, onOpenChange, onTurnOff }: QuestionProps) => (
  <AlertDialog onOpenChange={onOpenChange} open={open}>
    <AlertDialogPopup className="sm:max-w-96">
      <AlertDialogHeader>
        <AlertDialogTitle>Turn the filter off in {name}?</AlertDialogTitle>
        <AlertDialogDescription>
          {racks} racks lose their filter until you turn it on again.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="ghost" />}>Keep it on</AlertDialogClose>
        <AlertDialogClose onClick={onTurnOff} render={<Button variant="destructive" />}>
          Turn off
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
);

type FilterProps = { site: Site; on: boolean; onChange: (on: boolean) => void };

const Filter = ({ site, on, onChange }: FilterProps) => {
  const [asking, setAsking] = useState(false);

  return (
    <Field className="flex-row items-center gap-3 border-t px-4 py-3 first:border-t-0">
      <div className="grid min-w-0 flex-1 gap-1">
        <FieldLabel>Filter traffic in {site.name}</FieldLabel>
        <FieldDescription
          aria-live="polite"
          className={on ? undefined : 'text-destructive-foreground'}
        >
          {on ? `${site.racks} racks behind it` : `${site.racks} racks without a filter`}
        </FieldDescription>
      </div>
      {/* Off waits for the answer, on happens at once. */}
      <Switch checked={on} onCheckedChange={(next) => (next ? onChange(true) : setAsking(true))} />
      <Question
        onOpenChange={setAsking}
        onTurnOff={() => onChange(false)}
        open={asking}
        site={site}
      />
    </Field>
  );
};

export function Switch17() {
  const [offNames, setOffNames] = useState<string[]>([]);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Firewall, FW-100</FrameTitle>
        <p className="text-muted-foreground text-sm">
          {offNames.length === 0 ? 'All on' : `${offNames.length} off`}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {sites.map((site) => (
          <Filter
            key={site.name}
            on={!offNames.includes(site.name)}
            onChange={(on) =>
              setOffNames((names) =>
                on ? names.filter((name) => name !== site.name) : [...names, site.name]
              )
            }
            site={site}
          />
        ))}
      </FramePanel>
    </Frame>
  );
}
