import type { FormEvent } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

type TrackOrderFormProps = { onTrack: (order: string) => void };

export const TrackOrderForm = ({ onTrack }: TrackOrderFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onTrack(String(new FormData(event.currentTarget).get('order')));
  };

  return (
    <Form className="flex w-full flex-col gap-4" onSubmit={handleSubmit}>
      <Field name="order">
        <FieldLabel>Order number</FieldLabel>
        <Input required />
        <FieldError>Enter the order number.</FieldError>
      </Field>
      <Button type="submit">Track order</Button>
    </Form>
  );
};
