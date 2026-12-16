'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { Textarea } from '@/registry/default/ui/textarea';

export function Popover1() {
  const [open, setOpen] = useState(false);
  // Lives outside the popup, so the text is still there after a stray press closes it.
  const [feedback, setFeedback] = useState('');

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback('');
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover…</PopoverTrigger>
      <PopoverPopup className="w-80 max-w-(--available-width)">
        <div className="mb-4">
          <PopoverTitle className="text-base">Send us feedback</PopoverTitle>
          <PopoverDescription>Let us know how we can improve.</PopoverDescription>
        </div>
        <Form className="flex w-full flex-col gap-4" onSubmit={send}>
          <Field>
            <FieldLabel>Your feedback</FieldLabel>
            <Textarea
              onChange={(event) => setFeedback(event.target.value)}
              placeholder="e.g. Show the stock next to each part"
              value={feedback}
            />
          </Field>
          <Button type="submit">Send feedback</Button>
        </Form>
      </PopoverPopup>
    </Popover>
  );
}
