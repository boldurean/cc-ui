'use client';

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

const software = [
  { value: 'accounting', label: 'Accounting' },
  { value: 'antivirus', label: 'Antivirus' },
  { value: 'calendar', label: 'Calendar' },
  { value: 'chat', label: 'Chat' },
  { value: 'drawing', label: 'Drawing' },
  { value: 'mail', label: 'Mail' },
  { value: 'pdf', label: 'PDF editor' },
  { value: 'planning', label: 'Planning' },
  { value: 'remote', label: 'Remote desktop' },
  { value: 'spreadsheets', label: 'Spreadsheets' },
  { value: 'video', label: 'Video calls' },
  { value: 'vpn', label: 'VPN' },
];

const nameOf = (value: string) => software.find((one) => one.value === value)?.label;

const summary = (values: string[]) =>
  values.length > 2
    ? `${values.length} programs`
    : values.map(nameOf).join(', ') || 'Choose programs';

export function Select41() {
  return (
    <Field className="w-full">
      <FieldLabel>Install on the new laptop</FieldLabel>
      <SelectFilter autoHighlight>
        <Select defaultValue={['mail', 'vpn']} items={software} multiple>
          <SelectTrigger>
            <SelectValue>{summary}</SelectValue>
          </SelectTrigger>
          <SelectPopup
            search={
              <>
                <SelectSearch aria-label="Find a program" placeholder="e.g. Video calls" />
                <SelectEmpty>No programs match.</SelectEmpty>
              </>
            }
          >
            {software.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </SelectFilter>
    </Field>
  );
}
