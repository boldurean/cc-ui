'use client';

import { type AnyFieldApi, revalidateLogic, useForm } from '@tanstack/react-form';
import { cn } from 'cn';
import { PlusIcon, XIcon } from 'lucide-react';
import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { z } from 'zod';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError } from '@/registry/default/ui/field';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { focusFirstError } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const parts = [
  { value: 'PC-204', label: 'Patch cable, 3 m', price: 4 },
  { value: 'FC-210', label: 'Fiber cable, 3 m', price: 6 },
  { value: 'RK-220', label: 'Rail kit, 2U', price: 5 },
  { value: 'SD-018', label: 'SSD, 960 GB', price: 50 },
];

const order = z.object({
  lines: z.array(
    z.object({
      id: z.string(),
      part: z.string().nullable().pipe(z.string('Pick a part')),
      pieces: z.number().nullable().pipe(z.number('How many?').min(1, 'At least 1')),
    })
  ),
});

type Order = z.input<typeof order>;
type Line = Order['lines'][number];

const emptyLine = (id: string): Line => ({ id, part: null, pieces: null });

const firstOrder: Order = {
  lines: [{ id: 'first', part: 'PC-204', pieces: 120 }, emptyLine('second')],
};

const lineClass = 'grid w-full grid-cols-[minmax(0,1fr)_4.5rem_2rem] items-start gap-2';

const costOf = ({ lines }: Order) =>
  lines.reduce((sum, { part, pieces }) => {
    const price = parts.find(({ value }) => value === part)?.price ?? 0;
    return sum + price * (pieces ?? 0);
  }, 0);

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const Cell = ({ field, children }: { field: AnyFieldApi; children: ReactNode }) => {
  const { errors, isTouched } = field.state.meta;
  const shown = isTouched ? errors : [];

  return (
    <Field invalid={shown.length > 0} name={field.name}>
      {children}
      <FieldError errors={shown} />
    </Field>
  );
};

type ControlProps<Value> = {
  label: string;
  isNew?: boolean;
  value: Value | null;
  onChange: (value: Value | null) => void;
};

const PartSelect = ({ label, isNew, value, onChange }: ControlProps<string>) => (
  <Select items={parts} onValueChange={onChange} value={value}>
    <SelectTrigger aria-label={label} autoFocus={isNew} className="min-w-0">
      <SelectValue placeholder="Pick one" />
    </SelectTrigger>
    <SelectPopup>
      {parts.map((part) => (
        <SelectItem key={part.value} value={part.value}>
          {part.label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const PiecesInput = ({ label, value, onChange }: ControlProps<number>) => (
  <NumberField locale="en" onValueChange={onChange} value={value}>
    <NumberFieldGroup>
      <NumberFieldInput aria-label={label} className="text-left" placeholder="e.g. 40" />
    </NumberFieldGroup>
  </NumberField>
);

export const Forms2 = () => {
  const addButton = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState('');
  const [sent, setSent] = useState('');
  const form = useForm({
    defaultValues: firstOrder,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: order },
    onSubmit: ({ value }) => setSent(`Sent, ${euros(costOf(value))}`),
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent('');
    const { currentTarget } = event;
    await form.handleSubmit();
    focusFirstError(currentTarget);
  };

  return (
    <Card className="w-full max-w-md" render={<form noValidate onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>New order</CardTitle>
        <form.Subscribe selector={({ values }) => costOf(values)}>
          {(cost) => (
            <CardAction className="font-semibold text-sm tabular-nums">{euros(cost)}</CardAction>
          )}
        </form.Subscribe>
      </CardHeader>
      <form.Field mode="array" name="lines">
        {(lines) => (
          <CardPanel className="flex flex-col items-start gap-3">
            <p aria-hidden="true" className={cn(lineClass, 'font-medium text-sm leading-4')}>
              <span>Part</span>
              <span>Pieces</span>
            </p>
            <ul className="flex w-full flex-col gap-3">
              {lines.state.value.map(({ id }, index) => (
                <li className={lineClass} key={id}>
                  <form.Field name={`lines[${index}].part`}>
                    {(field) => (
                      <Cell field={field}>
                        <PartSelect
                          isNew={id === added}
                          label={`Part in line ${index + 1}`}
                          onChange={field.handleChange}
                          value={field.state.value}
                        />
                      </Cell>
                    )}
                  </form.Field>
                  <form.Field name={`lines[${index}].pieces`}>
                    {(field) => (
                      <Cell field={field}>
                        <PiecesInput
                          label={`Pieces in line ${index + 1}`}
                          onChange={field.handleChange}
                          value={field.state.value}
                        />
                      </Cell>
                    )}
                  </form.Field>
                  <Button
                    aria-label={`Take line ${index + 1} out`}
                    disabled={lines.state.value.length === 1}
                    onClick={() => {
                      lines.removeValue(index);
                      addButton.current?.focus();
                    }}
                    size="icon"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
            <Button
              icon={<PlusIcon aria-hidden="true" />}
              onClick={() => {
                const id = crypto.randomUUID();
                lines.pushValue(emptyLine(id));
                setAdded(id);
              }}
              ref={addButton}
              size="sm"
              variant="outline"
            >
              Add a line
            </Button>
          </CardPanel>
        )}
      </form.Field>
      <CardFooter>
        <CardDescription aria-live="polite">{sent}</CardDescription>
        <Button type="submit">Send order</Button>
      </CardFooter>
    </Card>
  );
};
