'use client';

import { FileTextIcon } from 'lucide-react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectEmpty,
  SelectFilter,
  SelectItem,
  SelectPopup,
  SelectSearch,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const centers = [
  { number: '4100', name: 'Data center, Dublin' },
  { number: '4110', name: 'Data center, Leeds' },
  { number: '4120', name: 'Data backup' },
  { number: '4200', name: 'Networks' },
  { number: '4210', name: 'Internet lines' },
  { number: '4300', name: 'Service desk' },
  { number: '4310', name: 'Field service' },
  { number: '4400', name: 'Laptops and phones' },
  { number: '4410', name: 'Software licenses' },
  { number: '4500', name: 'Purchasing' },
  { number: '4510', name: 'Warehouse, Dublin' },
  { number: '4520', name: 'Warehouse, Leeds' },
  { number: '4600', name: 'Training' },
];

type Center = (typeof centers)[number];

const CenterName = ({ center }: { center: Center }) => (
  <>
    <span className="me-3 text-muted-foreground tabular-nums">{center.number}</span>
    {center.name}
  </>
);

const pickedCenter = (number: string | null) => {
  const center = centers.find((one) => one.number === number);
  return center === undefined ? 'Pick a cost center' : <CenterName center={center} />;
};

const Invoice = () => (
  <div className="flex items-center gap-3">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background">
      <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">Invoice for PO-48213</p>
      <p className="text-muted-foreground text-xs leading-4">2 rack servers, 1U</p>
    </div>
    <p className="font-medium text-sm tabular-nums">€6,840</p>
  </div>
);

export function Select44() {
  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <Invoice />
      <Field>
        <FieldLabel>Cost center</FieldLabel>
        <SelectFilter autoHighlight>
          <Select>
            <SelectTrigger>
              <SelectValue>{pickedCenter}</SelectValue>
            </SelectTrigger>
            <SelectPopup
              search={
                <>
                  <SelectSearch aria-label="Find a cost center" placeholder="e.g. 4100 or Data" />
                  <SelectEmpty>No cost centers match.</SelectEmpty>
                </>
              }
            >
              {centers.map((center) => (
                <SelectItem
                  key={center.number}
                  label={`${center.number} ${center.name}`}
                  value={center.number}
                >
                  <CenterName center={center} />
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </SelectFilter>
      </Field>
    </div>
  );
}
