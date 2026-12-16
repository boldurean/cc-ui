'use client';

import { ClockIcon } from 'lucide-react';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const jobs = ['Swap the firewall', 'Install 2 servers', 'Label the cables'];

const ends = [
  { id: 'start', label: 'Start' },
  { id: 'end', label: 'End' },
] as const;

type End = (typeof ends)[number]['id'];
type Visit = Record<End, string>;
type Problem = { text: string; fields: readonly End[] };

const minutesOf = (time: string) => {
  const found = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  return found === null ? undefined : Number(found.at(1)) * 60 + Number(found.at(2));
};

const problemOf = (visit: Visit): Problem | undefined => {
  const start = minutesOf(visit.start);
  const end = minutesOf(visit.end);
  if (start === undefined) return { text: 'Write the start like 08:00.', fields: ['start'] };
  if (end === undefined) return { text: 'Write the end like 17:00.', fields: ['end'] };
  return end > start
    ? undefined
    : { text: 'The visit must end after it starts.', fields: ['start', 'end'] };
};

const lengthOf = ({ start, end }: Visit) => {
  const minutes = (minutesOf(end) ?? 0) - (minutesOf(start) ?? 0);
  const rest = minutes % 60;
  return `${Math.floor(minutes / 60)} h${rest === 0 ? '' : ` ${rest} min`} on site`;
};

// One rule for two fields: both turn red, and both point to the one message under them.
const TimeFields = () => {
  const messageId = useId();
  const [visit, setVisit] = useState<Visit>({ start: '08:00', end: '07:00' });
  const [checked, setChecked] = useState(true);
  const problem = problemOf(visit);
  const shown = checked ? problem : undefined;
  const type = (next: Visit) => {
    setVisit(next);
    setChecked(checked && problemOf(next) !== undefined);
  };

  return (
    <Field
      className="grid grid-cols-2 gap-x-3"
      invalid={shown !== undefined}
      onKeyDown={({ key }) => key === 'Enter' && setChecked(problem !== undefined)}
      render={(props) => <Fieldset aria-label="Time of the visit" {...props} />}
    >
      {ends.map(({ id, label }) => (
        <Field className="min-w-0" invalid={shown?.fields.includes(id) ?? false} key={id}>
          <FieldLabel>{label}</FieldLabel>
          <InputGroup>
            <InputGroupInput
              aria-describedby={messageId}
              autoComplete="off"
              className="tabular-nums"
              onBlur={() => setChecked(problem !== undefined)}
              onValueChange={(time) => type({ ...visit, [id]: time })}
              value={visit[id]}
            />
            <InputGroupAddon align="inline-end">
              <ClockIcon aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>
        </Field>
      ))}
      <div aria-live="polite" className="col-span-full min-h-4" id={messageId}>
        <FieldError errors={[shown?.text]} />
        {problem === undefined && <FieldDescription>{lengthOf(visit)}</FieldDescription>}
      </div>
    </Field>
  );
};

export function Field23() {
  return (
    <Card
      className="w-full max-w-82"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader className="flex items-center gap-3">
        <Avatar className="[--avatar-size:--spacing(10)]">
          <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
            TC
          </AvatarFallback>
        </Avatar>
        <div>
          <CardTitle>Visit by Tim Collins</CardTitle>
          <CardDescription>Cork, Thursday 17 December</CardDescription>
        </div>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <TimeFields />
        <Field>
          <FieldLabel>Work</FieldLabel>
          <Select defaultValue={jobs.at(0)}>
            <SelectTrigger className="min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {jobs.map((job) => (
                <SelectItem key={job} value={job}>
                  {job}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Cancel</Button>
        <Button type="submit">Plan visit</Button>
      </CardFooter>
    </Card>
  );
}
