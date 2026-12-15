'use client';

import { useState } from 'react';
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const states = [
  { dot: 'bg-warning', label: 'Waits for you', value: 'waiting' },
  { dot: 'bg-muted-foreground/64', label: 'Packed', value: 'packed' },
  { dot: 'bg-info', label: 'On its way', value: 'moving' },
  { dot: 'bg-success', label: 'Received', value: 'received' },
  { dot: 'bg-destructive', label: 'Canceled', value: 'canceled' },
];

const Dot = ({ className = '' }) => (
  <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${className}`} />
);

export function Select24() {
  const [state, setState] = useState('moving');

  return (
    <div className="w-full max-w-82">
      <Select items={states} onValueChange={(next) => setState(next ?? state)} value={state}>
        <SelectLabel>State of PO-48213</SelectLabel>
        <SelectTrigger>
          <Dot className={states.find(({ value }) => value === state)?.dot} />
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {states.map(({ dot, label, value }) => (
            <SelectItem key={value} value={value}>
              <span className="flex items-center gap-2">
                <Dot className={dot} />
                {label}
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
