'use client';

import { useId, useState } from 'react';
import { InputGroup, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const countries = [
  { dial: '+353', label: 'Ireland', value: 'IE' },
  { dial: '+44', label: 'United Kingdom', value: 'GB' },
  { dial: '+49', label: 'Germany', value: 'DE' },
  { dial: '+33', label: 'France', value: 'FR' },
  { dial: '+31', label: 'Netherlands', value: 'NL' },
];

// The group draws the border, so the trigger only keeps the line between the two parts.
const triggerClassName =
  'min-h-0 w-fit min-w-0 shrink-0 self-stretch rounded-e-none border-0 border-e bg-transparent shadow-none before:hidden sm:min-h-0 dark:bg-transparent';

const CountryCode = () => {
  const [code, setCode] = useState('IE');
  const dial = countries.find(({ value }) => value === code)?.dial;

  return (
    <Select items={countries} onValueChange={(next) => setCode(next ?? code)} value={code}>
      <SelectTrigger aria-label="Country code" className={triggerClassName}>
        <SelectValue>
          <span className="text-muted-foreground">{code}</span>
          <span className="ms-1.5 tabular-nums">{dial}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false} className="min-w-56">
        {countries.map(({ dial: prefix, label, value }) => (
          <SelectItem key={value} value={value}>
            <span className="flex justify-between gap-4">
              {label}
              <span className="text-muted-foreground tabular-nums">{prefix}</span>
            </span>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
};

export function InputGroup19() {
  const id = useId();
  const [phone, setPhone] = useState('1 496 0147');

  return (
    <div className="flex w-full max-w-82 flex-col items-start gap-2">
      <Label htmlFor={id}>Phone at the door</Label>
      <InputGroup>
        <CountryCode />
        <InputGroupInput
          aria-describedby={`${id}-note`}
          autoComplete="off"
          id={id}
          onValueChange={(text) => setPhone(text.replace(/[^\d ]/g, ''))}
          type="tel"
          value={phone}
        />
      </InputGroup>
      <p className="text-muted-foreground text-xs" id={`${id}-note`}>
        Tim calls it 10 minutes before the truck arrives
      </p>
    </div>
  );
}
