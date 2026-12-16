'use client';

import { CircleAlertIcon } from 'lucide-react';
import { useRef, useState } from 'react';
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
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const prefix = 'PO-';
const length = 5;
const amounts = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];

const problemOf = (text: string) => {
  const order = text.trim().toUpperCase();
  const digits = order.slice(prefix.length);
  const missing = length - digits.length;
  if (!order.startsWith(prefix)) return 'Start with PO-';
  if (/\D/.test(digits)) return 'Only digits after PO-';
  if (missing < 0) return 'Five digits are enough';
  if (missing === 0) return undefined;
  return missing === 1 ? 'One digit is missing' : `${amounts.at(missing)} digits are missing`;
};

export function Input14() {
  const [order, setOrder] = useState('PO-4821');
  const [checked, setChecked] = useState(true);
  const field = useRef<HTMLInputElement>(null);
  const problem = checked ? problemOf(order) : undefined;
  const wrong = problem !== undefined;

  // A number that was right is checked again only when people leave the box.
  const type = (text: string) => {
    setOrder(text);
    setChecked(checked && problemOf(text) !== undefined);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Report a broken device</CardTitle>
      </CardHeader>
      <CardPanel>
        <Field invalid={wrong}>
          <div className="flex flex-col gap-1">
            <FieldLabel>Order number</FieldLabel>
            <FieldDescription>PO- and five digits, as on the delivery note</FieldDescription>
          </div>
          <InputGroup>
            <InputGroupInput
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              onBlur={() => setChecked(problemOf(order) !== undefined)}
              onValueChange={type}
              ref={field}
              spellCheck={false}
              value={order}
            />
            {wrong && (
              <InputGroupAddon align="inline-end">
                <CircleAlertIcon aria-hidden="true" className="text-destructive-foreground" />
              </InputGroupAddon>
            )}
          </InputGroup>
          <div aria-live="polite" className="min-h-4">
            <FieldError errors={[problem]} />
          </div>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription>Step 1 of 3</CardDescription>
        <Button onClick={() => wrong && field.current?.focus()} variant="outline">
          Next
        </Button>
      </CardFooter>
    </Card>
  );
}
