'use client';

import { useState } from 'react';
import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

type FieldsProps = { onSave: () => void };

const person = [
  { label: 'Name', type: 'text', value: 'Vasilii Boldurean' },
  { label: 'Email', type: 'email', value: 'vasilii@example.com' },
  { label: 'Desk', type: 'text', value: 'Dublin, room 2.14' },
];

const formats = [
  { label: 'Words', options: ['English', 'German', 'French'] },
  { label: 'Dates', options: ['15 December 2026', '15/12/2026', '2026-12-15'] },
  { label: 'Numbers', options: ['1,284.50', '1.284,50', '1 284.50'] },
];

const notices = [
  { label: 'Orders to approve', note: 'An email right away', on: true },
  { label: 'Deliveries', note: 'An email on the morning they come', on: true },
  { label: 'Parts that run low', note: 'An email every Monday', on: false },
];

const printers = [
  { label: 'Labels', options: ['Label printer, dock 2', 'Label printer, shelf B4'] },
  { label: 'Papers', options: ['Front desk', 'Floor 2', 'Rack room'] },
];

type PickFieldProps = FieldsProps & { label: string; options: string[] };

const PickField = ({ label, onSave, options }: PickFieldProps) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Select defaultValue={options.at(0)} onValueChange={onSave}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type SwitchRowProps = FieldsProps & { label: string; note: string; on: boolean };

const SwitchRow = ({ label, note, on, onSave }: SwitchRowProps) => (
  <Label className="flex items-start justify-between gap-4 font-normal">
    <span className="flex flex-col gap-1">
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground text-xs">{note}</span>
    </span>
    <Switch defaultChecked={on} onCheckedChange={onSave} />
  </Label>
);

const ProfileFields = ({ onSave }: FieldsProps) =>
  person.map(({ label, type, value }) => (
    <Field key={label}>
      <FieldLabel>{label}</FieldLabel>
      <Input defaultValue={value} onValueChange={onSave} type={type} />
    </Field>
  ));

const LanguageFields = ({ onSave }: FieldsProps) =>
  formats.map((format) => <PickField key={format.label} onSave={onSave} {...format} />);

const NoticeFields = ({ onSave }: FieldsProps) =>
  notices.map((notice) => <SwitchRow key={notice.label} onSave={onSave} {...notice} />);

const PrinterFields = ({ onSave }: FieldsProps) => (
  <>
    {printers.map((printer) => (
      <PickField key={printer.label} onSave={onSave} {...printer} />
    ))}
    <SwitchRow label="Print on both sides" note="Saves paper" on onSave={onSave} />
  </>
);

const SignInFields = ({ onSave }: FieldsProps) => {
  const [devices, setDevices] = useState(3);
  const signOut = () => {
    setDevices(1);
    onSave();
  };

  return (
    <>
      <SwitchRow label="Ask for a code" note="On every new device" on onSave={onSave} />
      <SwitchRow label="Stay signed in" note="For 30 days" on={false} onSave={onSave} />
      <div className="flex flex-col items-start gap-3">
        <p aria-live="polite" className="text-sm">
          {devices === 1 ? 'Signed in only here' : `Signed in on ${devices} devices`}
        </p>
        <Button disabled={devices === 1} onClick={signOut} size="sm" variant="outline">
          Sign out the others
        </Button>
      </div>
    </>
  );
};

const sections = [
  { Fields: ProfileFields, label: 'Profile' },
  { Fields: LanguageFields, label: 'Language' },
  { Fields: NoticeFields, label: 'Notices' },
  { Fields: PrinterFields, label: 'Printers' },
  { Fields: SignInFields, label: 'Sign-in' },
];

// The line of the open tab stands on the border between the list and the fields.
const listClassName =
  'sm:w-full sm:gap-y-0.5 sm:*:data-[slot=tab-indicator]:right-0 sm:*:data-[slot=tab-indicator]:left-auto sm:*:data-[slot=tab-indicator]:translate-x-px!';

export function Tabs21() {
  const isPhone = useMediaQuery('max-sm');
  const [saved, setSaved] = useState(false);
  const save = () => setSaved(true);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Settings</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved ? 'Saved just now' : 'Saved at 9:12'}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Tabs
          className="gap-0 sm:min-h-60"
          defaultValue="Language"
          orientation={isPhone ? 'horizontal' : 'vertical'}
        >
          <div className="max-sm:border-b max-sm:px-1 max-sm:pt-1 sm:w-34 sm:shrink-0 sm:border-e sm:py-3">
            <TabsList
              aria-label="Settings"
              className={listClassName}
              size={isPhone ? 'default' : 'lg'}
              variant="underline"
            >
              {sections.map(({ label }) => (
                <TabsTab key={label} value={label}>
                  {label}
                </TabsTab>
              ))}
            </TabsList>
          </div>
          {sections.map(({ Fields, label }) => (
            <TabsPanel
              className="flex min-w-0 flex-col gap-5 p-4"
              keepMounted
              key={label}
              value={label}
            >
              <Fields onSave={save} />
            </TabsPanel>
          ))}
        </Tabs>
      </FramePanel>
    </Frame>
  );
}
