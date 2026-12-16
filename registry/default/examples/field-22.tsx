'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Spinner } from '@/registry/default/ui/spinner';

const switches = [
  { id: 'switch1', label: 'Switch 1' },
  { id: 'switch2', label: 'Switch 2' },
  { id: 'switch3', label: 'Switch 3' },
] as const;

type SwitchId = (typeof switches)[number]['id'];
type Names = Record<SwitchId, string>;

const namesInHall = ['rack-a1-sw02', 'rack-b4-sw01'];

const firstNames: Names = {
  switch1: 'rack-a1-sw01',
  switch2: 'rack-a1-sw02',
  switch3: 'rack-a1-sw03',
};

const problemOf = (id: SwitchId, names: Names) => {
  const name = names[id].trim();
  const twin = switches.find((other) => other.id !== id && names[other.id].trim() === name);
  if (name === '') return 'Give the switch a name';
  if (namesInHall.includes(name)) return 'Used in Hall 1, pick another';
  return twin === undefined ? undefined : `Same as ${twin.label}, pick another`;
};

type NameFieldProps = {
  label: string;
  name: string;
  checking: boolean;
  problem: string | undefined;
  onChange: (name: string) => void;
};

const NameField = ({ label, name, checking, problem, onChange }: NameFieldProps) => {
  const wrong = !checking && problem !== undefined;
  const free = !checking && !wrong;

  return (
    <Field className="min-w-0" invalid={wrong}>
      <FieldLabel>{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          onValueChange={onChange}
          spellCheck={false}
          value={name}
        />
        <InputGroupAddon align="inline-end" className="w-7 justify-end">
          {checking && <Spinner aria-hidden="true" />}
          {free && <CheckIcon aria-hidden="true" />}
        </InputGroupAddon>
      </InputGroup>
      <div aria-live="polite">
        {wrong ? (
          <FieldError errors={[problem]} />
        ) : (
          <FieldDescription>{checking ? 'Checking the name' : 'Free to use'}</FieldDescription>
        )}
      </div>
    </Field>
  );
};

export function Field22() {
  const [names, setNames] = useState(firstNames);
  const [checked, setChecked] = useState({ ...firstNames, switch3: '' });
  const isChecking = (id: SwitchId) => names[id] !== checked[id];
  const free = switches.filter(
    ({ id }) => !isChecking(id) && problemOf(id, names) === undefined
  ).length;

  // Stands in for the server: it answers once the typing has stopped for a moment.
  useEffect(() => {
    const timer = window.setTimeout(() => setChecked(names), 1200);
    return () => window.clearTimeout(timer);
  }, [names]);

  return (
    <Form className="@container w-full max-w-2xl" onSubmit={(event) => event.preventDefault()}>
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Name 3 core switches</FrameTitle>
          <p className="text-muted-foreground text-sm @max-sm:text-xs">Hall 1, rack A1</p>
        </FrameHeader>
        <FramePanel className="grid grid-cols-3 gap-4 px-4 @max-xl:grid-cols-1">
          {switches.map(({ id, label }) => (
            <NameField
              checking={isChecking(id)}
              key={id}
              label={label}
              name={names[id]}
              onChange={(name) => setNames({ ...names, [id]: name })}
              problem={problemOf(id, names)}
            />
          ))}
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-col @max-sm:items-stretch @max-sm:ps-1">
          <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums @max-sm:px-3">
            {free} of {switches.length} names {free === 1 ? 'is' : 'are'} free
          </p>
          <div className="flex gap-2 @max-sm:*:flex-1">
            <Button variant="ghost">Cancel</Button>
            <Button type="submit">Save names</Button>
          </div>
        </FrameFooter>
      </Frame>
    </Form>
  );
}
