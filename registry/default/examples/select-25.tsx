'use client';

import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const priorities = [
  { label: 'Low', level: 1, value: 'low' },
  { label: 'Normal', level: 2, value: 'normal' },
  { label: 'High', level: 3, value: 'high' },
  { label: 'Urgent', level: 4, value: 'urgent' },
];

const bars = [
  { height: 5, step: 1, x: 2, y: 9 },
  { height: 8, step: 2, x: 6.5, y: 6 },
  { height: 11, step: 3, x: 11, y: 3 },
];

const Bars = ({ level }: { level: number }) => (
  <svg aria-hidden="true" className="text-muted-foreground" fill="currentColor" viewBox="0 0 16 16">
    {bars.map(({ height, step, x, y }) => (
      <rect
        height={height}
        key={step}
        opacity={step > level ? 0.28 : 1}
        rx="1"
        width="3"
        x={x}
        y={y}
      />
    ))}
  </svg>
);

const PriorityIcon = ({ level = 0 }) =>
  level > bars.length ? (
    <CircleAlertIcon aria-hidden="true" className="text-destructive-foreground" />
  ) : (
    <Bars level={level} />
  );

export function Select25() {
  const [priority, setPriority] = useState('normal');

  return (
    <div className="w-full max-w-82">
      <Select
        items={priorities}
        onValueChange={(next) => setPriority(next ?? priority)}
        value={priority}
      >
        <SelectLabel>Priority of the ticket</SelectLabel>
        <SelectTrigger>
          <PriorityIcon level={priorities.find(({ value }) => value === priority)?.level} />
          <SelectValue />
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {priorities.map(({ label, level, value }) => (
            <SelectItem key={value} value={value}>
              <span className="flex items-center gap-2">
                <PriorityIcon level={level} />
                {label}
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
