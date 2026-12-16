'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { RadioGroup, RadioPrimitive } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sizes = { '24': '24 units', '42': '42 units', '48': '48 units' };

const colors = [
  { name: 'Navy', fill: 'bg-cobalt-800 dark:bg-cobalt-600' },
  { name: 'Blue', fill: 'bg-azure-500' },
  { name: 'Green', fill: 'bg-jade-500' },
  { name: 'Yellow', fill: 'bg-citron-300' },
  { name: 'Orange', fill: 'bg-ember-400' },
  { name: 'Purple', fill: 'bg-iris-500' },
];

type Settings = { power: number | null; color: string };
type SettingsProps = { settings: Settings; onChange: (settings: Settings) => void };

const PowerField = ({ settings, onChange }: SettingsProps) => (
  <Field name="power">
    <FieldLabel>Power limit</FieldLabel>
    <NumberField
      locale="en"
      max={20}
      min={1}
      onValueChange={(power) => onChange({ ...settings, power })}
      value={settings.power}
    >
      <NumberFieldGroup>
        <NumberFieldInput className="text-start" />
        <span aria-hidden="true" className="self-center pe-3 text-muted-foreground">
          kW
        </span>
      </NumberFieldGroup>
    </NumberField>
    <FieldDescription>Above this, the rack sends an alert</FieldDescription>
  </Field>
);

const ColorField = ({ settings, onChange }: SettingsProps) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <p className="flex gap-2 text-sm leading-4">
        <span className="font-medium" id={id}>
          Label color
        </span>
        <span aria-hidden="true" className="text-muted-foreground">
          {settings.color}
        </span>
      </p>
      <RadioGroup
        aria-labelledby={id}
        className="flex-row flex-wrap gap-2.5 @max-xs:gap-1.5"
        onValueChange={(color) => onChange({ ...settings, color })}
        value={settings.color}
      >
        {colors.map(({ name, fill }) => (
          <RadioPrimitive.Root
            aria-label={name}
            className={`relative size-6 cursor-pointer rounded-full outline-none ring-foreground ring-offset-2 ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-ring data-checked:ring-2 ${fill}`}
            key={name}
            value={name}
          />
        ))}
      </RadioGroup>
    </div>
  );
};

const AdvancedSettings = ({ settings, onChange }: SettingsProps) => (
  <Collapsible className="rounded-xl border" defaultOpen>
    <CollapsibleTrigger className="group flex h-11 w-full cursor-pointer items-center gap-2 rounded-xl px-3.5 text-start text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span className="flex-1 font-medium">Advanced settings</span>
      <span className="text-muted-foreground tabular-nums group-data-panel-open:hidden">
        {settings.power === null ? 'No limit' : `${settings.power} kW`}
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div className="flex flex-col gap-4 px-3.5 pt-1.5 pb-4">
        <PowerField onChange={onChange} settings={settings} />
        <ColorField onChange={onChange} settings={settings} />
      </div>
    </CollapsiblePanel>
  </Collapsible>
);

const SizeField = () => (
  <Field name="size">
    <FieldLabel>Size</FieldLabel>
    <Select defaultValue="42" items={sizes}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {Object.entries(sizes).map(([units, name]) => (
          <SelectItem key={units} value={units}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

export function Collapsible11() {
  const [settings, setSettings] = useState<Settings>({ power: 6, color: 'Blue' });

  return (
    <Card
      className="@container w-full max-w-98"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle className="text-xl leading-7">Add a rack</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 @max-xs:grid-cols-1">
          <Field className="relative" name="name">
            <FieldLabel>Name</FieldLabel>
            <Input defaultValue="B5" required />
            {/* It stands in the gap below the field, so the form keeps its height. */}
            <FieldError className="absolute top-full mt-0.5">Give the rack a name</FieldError>
          </Field>
          <SizeField />
        </div>
        <AdvancedSettings onChange={setSettings} settings={settings} />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button variant="ghost">Cancel</Button>
        <Button type="submit">Add rack</Button>
      </CardFooter>
    </Card>
  );
}
