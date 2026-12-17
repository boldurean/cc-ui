'use client';

import { PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

type Fact = { label: string; value?: string; known: string };

// `known` stands in for what your form would ask for.
const firstFacts: Fact[] = [
  { known: '', label: 'Email', value: 'anton.klymko@example.com' },
  { known: '+353 1 555 0142', label: 'Phone' },
  { known: '', label: 'Site', value: 'Cork' },
  { known: 'Laptop, 14 inch', label: 'Laptop' },
];

const missingNote = (count: number) => {
  if (count === 0) return 'Nothing is missing';
  return count === 1 ? '1 fact is missing' : `${count} facts are missing`;
};

export function DescriptionList9() {
  const [facts, setFacts] = useState(firstFacts);
  const missing = facts.filter(({ value }) => value === undefined).length;

  const add = (label: string) =>
    setFacts((all) =>
      all.map((fact) => (fact.label === label ? { ...fact, value: fact.known } : fact))
    );

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Anton Klymko</CardTitle>
        <CardDescription>Field engineer</CardDescription>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue
                action={
                  value === undefined ? (
                    <Button
                      aria-label={`Add ${label.toLowerCase()}`}
                      icon={<PlusIcon />}
                      onClick={() => add(label)}
                      size="sm"
                      variant="outline"
                    >
                      Add
                    </Button>
                  ) : undefined
                }
              >
                {value}
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{missingNote(missing)}</CardDescription>
        <Button disabled={missing === 0} variant="outline">
          Ask Anton
        </Button>
      </CardFooter>
    </Card>
  );
}
