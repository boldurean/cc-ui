'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Spinner } from '@/registry/default/ui/spinner';

// Each option is today written that way, so nobody has to read a pattern such as DD/MM/YYYY.
const settings = [
  { label: 'Language', options: ['English', 'French', 'German'] },
  { label: 'Dates', options: ['15 Dec 2026', '15/12/2026', '2026-12-15'] },
  { label: 'Time', options: ['14:30', '2:30 PM'] },
  { label: 'Week starts on', options: ['Monday', 'Saturday', 'Sunday'] },
  { label: 'Numbers', options: ['1,140.00', '1.140,00', '1 140,00'] },
  { label: 'Temperature', options: ['°C', '°F'] },
];

const savingMs = 900;

type SettingProps = (typeof settings)[number] & { onChange: () => void };

const Setting = ({ label, options, onChange }: SettingProps) => (
  <Field className="flex-row items-center justify-between">
    <FieldLabel className="font-normal text-sm/4">{label}</FieldLabel>
    <Select defaultValue={options.at(0)} onValueChange={onChange}>
      <SelectTrigger className="w-38 min-w-0 shrink-0 tabular-nums @max-2xs:w-35">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false} className="tabular-nums">
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const SavedNote = ({ saving }: { saving: boolean }) => (
  <p
    aria-live="polite"
    className={`flex h-5 items-center gap-1.5 text-xs ${saving ? 'text-muted-foreground' : 'text-success-foreground'}`}
  >
    {saving ? (
      <Spinner aria-hidden="true" />
    ) : (
      <CheckIcon aria-hidden="true" className="size-3.5" />
    )}
    {saving ? 'Saving' : 'Saved'}
  </p>
);

export function Select36() {
  const [changes, setChanges] = useState(0);
  const [saved, setSaved] = useState(0);

  // Stands in for your server. A new change starts the wait again.
  useEffect(() => {
    if (changes === saved) return undefined;
    const timer = window.setTimeout(() => setSaved(changes), savingMs);
    return () => window.clearTimeout(timer);
  }, [changes, saved]);

  return (
    <Fieldset className="@container flex w-full min-w-0 max-w-82 flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <FieldsetLegend className="text-base leading-5">Dates and numbers</FieldsetLegend>
        <SavedNote saving={changes !== saved} />
      </div>
      <div className="flex flex-col gap-4">
        {settings.map(({ label, options }) => (
          <Setting
            key={label}
            label={label}
            onChange={() => setChanges((count) => count + 1)}
            options={options}
          />
        ))}
      </div>
    </Fieldset>
  );
}
