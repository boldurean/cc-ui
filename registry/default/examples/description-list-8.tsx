'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

type Fact = { label: string; value: string; choices: readonly string[] };

const firstFacts: Fact[] = [
  { choices: ['Dublin, Hall 1', 'Dublin, Hall 2'], label: 'Site', value: 'Dublin, Hall 1' },
  {
    choices: ['Tim Collins', 'Anton Klymko', 'Michael Lever'],
    label: 'Looked after by',
    value: 'Tim Collins',
  },
  {
    choices: ['12 January 2027', '9 February 2027'],
    label: 'Next check',
    value: '12 January 2027',
  },
];

type EditProps = { fact: Fact; onCancel: () => void; onSave: (value: string) => void };

const EditFact = ({ fact, onCancel, onSave }: EditProps) => {
  const [value, setValue] = useState(fact.value);

  return (
    <div className="-my-1 flex flex-col gap-2">
      <Select onValueChange={(next) => setValue(next ?? value)} value={value}>
        <SelectTrigger aria-label={fact.label} autoFocus>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {fact.choices.map((choice) => (
            <SelectItem key={choice} value={choice}>
              {choice}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <div className="flex gap-2">
        <Button onClick={() => onSave(value)} size="sm">
          Save
        </Button>
        <Button onClick={onCancel} size="sm" variant="ghost">
          Cancel
        </Button>
      </div>
    </div>
  );
};

export function DescriptionList8() {
  const [facts, setFacts] = useState(firstFacts);
  const [open, setOpen] = useState<string>();

  const save = (label: string, value: string) => {
    setFacts((all) => all.map((fact) => (fact.label === label ? { ...fact, value } : fact)));
    setOpen(undefined);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack A4</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          {facts.map((fact) => (
            <DescriptionItem key={fact.label}>
              <DescriptionLabel>{fact.label}</DescriptionLabel>
              {open === fact.label ? (
                <DescriptionValue>
                  <EditFact
                    fact={fact}
                    onCancel={() => setOpen(undefined)}
                    onSave={(value) => save(fact.label, value)}
                  />
                </DescriptionValue>
              ) : (
                <DescriptionValue
                  action={
                    <Button
                      aria-label={`Change ${fact.label.toLowerCase()}`}
                      className="-me-2"
                      onClick={() => setOpen(fact.label)}
                      size="sm"
                      variant="ghost"
                    >
                      Change
                    </Button>
                  }
                >
                  {fact.value}
                </DescriptionValue>
              )}
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
    </Card>
  );
}
