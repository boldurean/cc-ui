'use client';

import { useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
};

type PersonId = keyof typeof people;

const options = Object.entries(people).map(([value, { name }]) => ({ label: name, value }));

// Stock knows the number of its own laptops. Any other one has to be read off the sticker.
const devices = {
  small: { name: 'Laptop, 14 inch', serial: 'SN-0481-7712' },
  large: { name: 'Laptop, 16 inch', serial: 'SN-0481-7930' },
  other: { name: 'Another laptop', serial: null },
};

type DeviceId = keyof typeof devices;

const deviceOptions = Object.entries(devices).map(([value, { name }]) => ({ label: name, value }));

const Person = ({ id }: { id: PersonId }) => {
  const { name, initials, color } = people[id];
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <span className="truncate">{name}</span>
    </span>
  );
};

const PersonField = () => {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>For</Label>
      <Select defaultValue="anthony" items={options}>
        <SelectTrigger id={id}>
          <SelectValue>{(value: PersonId) => <Person id={value} />}</SelectValue>
        </SelectTrigger>
        <SelectPopup>
          {options.map(({ value }) => (
            <SelectItem key={value} value={value}>
              <Person id={value as PersonId} />
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
};

type DeviceFieldProps = { device: DeviceId; onChange: (device: DeviceId) => void };

const DeviceField = ({ device, onChange }: DeviceFieldProps) => {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>Device</Label>
      <Select
        items={deviceOptions}
        onValueChange={(next) => onChange(next as DeviceId)}
        value={device}
      >
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {deviceOptions.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
};

const SerialField = ({ serial }: { serial: string | null }) => {
  const [typed, setTyped] = useState('');
  return (
    <Field disabled={serial !== null}>
      <FieldLabel>Serial number</FieldLabel>
      <Input
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        onValueChange={setTyped}
        placeholder="e.g. SN-0481-7712"
        spellCheck={false}
        value={serial ?? typed}
      />
      <FieldDescription aria-live="polite">
        {serial === null ? 'On the sticker under the laptop' : 'Comes with the device'}
      </FieldDescription>
    </Field>
  );
};

export function Label6() {
  const [device, setDevice] = useState<DeviceId>('small');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Give out a laptop</CardTitle>
        <CardDescription>From the stock in Dublin</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <PersonField />
        <DeviceField device={device} onChange={setDevice} />
        <SerialField serial={devices[device].serial} />
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button>Give it out</Button>
      </CardFooter>
    </Card>
  );
}
