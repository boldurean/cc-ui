'use client';

import { ChevronDownIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';
import { Textarea } from '@/registry/default/ui/textarea';

const firstPart = {
  name: 'Rail kit, 4U',
  number: 'RK-440',
  shelf: 'Dublin, B5',
  reorderAt: '40',
  note: '',
};

type Part = typeof firstPart;

const results = {
  save: 'is saved',
  another: 'is saved, now the next one',
  label: 'is saved, the label prints now',
  draft: 'is kept as a draft',
};

type Way = keyof typeof results;

const SaveButton = ({ onSave }: { onSave: (way: Way) => void }) => (
  <Group aria-label="Save the part">
    <Button type="submit">Save</Button>
    <GroupSeparator className="bg-primary/72" />
    <Menu>
      <MenuTrigger render={<Button aria-label="More ways to save" size="icon" />}>
        <ChevronDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={() => onSave('another')}>Save and add another</MenuItem>
        <MenuItem onClick={() => onSave('label')}>Save and print a label</MenuItem>
        <MenuSeparator />
        <MenuItem onClick={() => onSave('draft')}>Keep as a draft</MenuItem>
      </MenuPopup>
    </Menu>
  </Group>
);

type FieldsProps = { part: Part; onChange: (change: Partial<Part>) => void };

const PartFields = ({ part, onChange }: FieldsProps) => (
  <FramePanel className="flex flex-col gap-4 p-3">
    <Field>
      <FieldLabel>Name</FieldLabel>
      <Input onValueChange={(name) => onChange({ name })} value={part.name} />
    </Field>
    <Field>
      <FieldLabel>Number</FieldLabel>
      <Input onValueChange={(number) => onChange({ number })} value={part.number} />
    </Field>
    <div className="grid grid-cols-2 gap-3">
      <Field className="min-w-0">
        <FieldLabel>Shelf</FieldLabel>
        <Input onValueChange={(shelf) => onChange({ shelf })} value={part.shelf} />
      </Field>
      <Field className="min-w-0">
        <FieldLabel>Order more at</FieldLabel>
        <InputGroup>
          <InputGroupInput
            inputMode="numeric"
            onValueChange={(reorderAt) => onChange({ reorderAt })}
            value={part.reorderAt}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>pieces</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
    <Field>
      <FieldLabel>Note</FieldLabel>
      <Textarea
        onChange={(event) => onChange({ note: event.target.value })}
        placeholder="e.g. Lift it with two people"
        value={part.note}
      />
    </Field>
  </FramePanel>
);

export function Menu18() {
  const [part, setPart] = useState(firstPart);
  const [message, setMessage] = useState('Not saved yet');

  const change = (changes: Partial<Part>) => {
    setPart({ ...part, ...changes });
    setMessage('Not saved yet');
  };

  // The next part often goes on the same shelf, so only the words about this one are cleared.
  const save = (way: Way) => {
    if (part.name.trim() === '') return setMessage('Give the part a name first');
    setMessage(`${part.name} ${results[way]}`);
    if (way === 'another') setPart({ ...part, name: '', number: '', note: '' });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    save('save');
  };

  return (
    <Form className="w-full max-w-82" onSubmit={submit}>
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
          <FrameTitle>New part</FrameTitle>
          <SaveButton onSave={save} />
        </FrameHeader>
        <PartFields onChange={change} part={part} />
        <FrameFooter className="px-4 py-3">
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {message}
          </p>
        </FrameFooter>
      </Frame>
    </Form>
  );
}
