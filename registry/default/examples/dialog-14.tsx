'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Separator } from '@/registry/default/ui/separator';
import { Switch } from '@/registry/default/ui/switch';

const formats = ['Excel', 'CSV', 'PDF'];
const columns = ['Order number', 'Delivery date', 'Supplier', 'Total'];
const open = 42;
const closed = 310;

const Format = () => (
  <div className="flex flex-col gap-2">
    <span className="font-medium text-sm/4" id="export-format">
      Format
    </span>
    <SegmentedControl
      aria-labelledby="export-format"
      className="w-full"
      render={<RadioGroupPrimitive defaultValue="Excel" />}
    >
      {formats.map((format) => (
        <SegmentedControlItem
          className="grow"
          key={format}
          render={<RadioPrimitive.Root value={format} />}
        >
          {format}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </div>
);

type ColumnsProps = { value: string[]; onValueChange: (value: string[]) => void };

// The box on top turns all of them on or off, and shows a dash while only some are on.
const Columns = ({ value, onValueChange }: ColumnsProps) => (
  <CheckboxGroup
    allValues={columns}
    aria-labelledby="export-columns"
    className="w-full"
    onValueChange={onValueChange}
    value={value}
  >
    <Label id="export-columns">
      <Checkbox parent />
      All columns
    </Label>
    <div className="grid w-full grid-cols-2 gap-3 ps-6">
      {columns.map((column) => (
        <Label className="font-normal" key={column}>
          <Checkbox value={column} />
          {column}
        </Label>
      ))}
    </div>
  </CheckboxGroup>
);

export const Dialog14 = () => {
  const [chosen, setChosen] = useState(['Order number', 'Delivery date', 'Supplier']);
  const [withClosed, setWithClosed] = useState(false);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Export orders…</DialogTrigger>
      <DialogPopup className="sm:max-w-105" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Export orders</DialogTitle>
          <DialogDescription>{open} open orders match your filter.</DialogDescription>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-5">
          <Format />
          <Columns onValueChange={setChosen} value={chosen} />
          <Separator />
          <Field className="flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <FieldLabel>Closed orders too</FieldLabel>
              <FieldDescription>Adds {closed} orders from this year.</FieldDescription>
            </div>
            <Switch checked={withClosed} onCheckedChange={setWithClosed} />
          </Field>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose disabled={chosen.length === 0} render={<Button />}>
            Export {withClosed ? open + closed : open} orders
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
