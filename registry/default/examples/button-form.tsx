'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

// A form footer: the way out on the far left, the quiet step, then the main action last.
export const ButtonForm = () => (
  <Card
    className="@container w-full"
    render={<Form onSubmit={(event) => event.preventDefault()} />}
  >
    <CardHeader>
      <CardTitle>New transfer</CardTitle>
      <CardDescription>Move stock between two sites.</CardDescription>
    </CardHeader>
    <CardPanel className="grid grid-cols-2 gap-4">
      <Field>
        <FieldLabel>From</FieldLabel>
        <Input defaultValue="Birmingham" />
      </Field>
      <Field>
        <FieldLabel>To</FieldLabel>
        <Input defaultValue="Leeds" />
      </Field>
      <Field>
        <FieldLabel>Quantity</FieldLabel>
        <Input defaultValue="24" inputMode="numeric" />
      </Field>
    </CardPanel>
    <CardFooter className="flex-wrap gap-2">
      <Button variant="destructive-outline" className="@max-sm:flex-1">
        Discard
      </Button>
      <Button variant="outline" className="@max-sm:flex-1 @sm:ms-auto">
        Save draft
      </Button>
      <Button type="submit" className="@max-sm:order-first @max-sm:w-full">
        Book transfer
      </Button>
    </CardFooter>
  </Card>
);
