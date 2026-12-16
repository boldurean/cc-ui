'use client';

import { useRef } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Textarea } from '@/registry/default/ui/textarea';

export const Dialog9 = () => {
  const problemRef = useRef<HTMLTextAreaElement | null>(null);
  const reportsRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>Report a problem…</DialogTrigger>
        {/* The name is already filled in, so focus skips to the problem. On close it goes to the list. */}
        <DialogPopup
          className="sm:max-w-sm"
          finalFocus={reportsRef}
          initialFocus={problemRef}
          showCloseButton={false}
        >
          <DialogHeader>
            <DialogTitle>Report a problem</DialogTitle>
            <DialogDescription>The service desk answers within a working day.</DialogDescription>
          </DialogHeader>
          <Form className="contents" onSubmit={(event) => event.preventDefault()}>
            <DialogPanel className="grid gap-4">
              <Field>
                <FieldLabel>Your name</FieldLabel>
                <Input defaultValue="Vasilii Boldurean" type="text" />
              </Field>
              <Field>
                <FieldLabel>What went wrong?</FieldLabel>
                <Textarea ref={problemRef} />
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button type="submit">Send report</Button>
            </DialogFooter>
          </Form>
        </DialogPopup>
      </Dialog>
      <Button ref={reportsRef} variant="ghost">
        View my reports
      </Button>
    </div>
  );
};
