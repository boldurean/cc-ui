'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';

const servers = Array.from({ length: 14 }, (_, place) => `Server ${place + 1}`);

const Rack = () => (
  <div
    aria-hidden="true"
    className="mx-6 grid grid-flow-col grid-cols-2 grid-rows-7 gap-x-2 gap-y-1 rounded-lg bg-muted p-3 max-sm:gap-y-0.5 max-sm:p-2"
  >
    {servers.map((server) => (
      <div
        className="flex h-3.5 items-center gap-1.5 rounded-[.25rem] border bg-background px-1.5 max-sm:h-2.5"
        key={server}
      >
        <span className="size-1 rounded-full bg-success" />
        <span className="h-0.5 flex-1 rounded-full bg-border" />
      </div>
    ))}
  </div>
);

// The line under the box is always there, so the buttons stay in place when the message comes.
const ServiceDesk = () => (
  <Field className="gap-1 px-6 pt-4 pb-2" name="told">
    <FieldLabel className="font-normal">
      <Checkbox required />
      The service desk knows about it
    </FieldLabel>
    <div className="min-h-4 ps-6">
      <FieldError>Tell them before you power off</FieldError>
    </div>
  </Field>
);

export function AlertDialog14() {
  const [open, setOpen] = useState(false);

  return (
    <AlertDialog onOpenChange={setOpen} open={open}>
      <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
        Power off rack B4…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Power off rack B4?</AlertDialogTitle>
          <AlertDialogDescription>
            All {servers.length} servers go offline at once. It takes 20 minutes to start them
            again.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Form className="contents" onFormSubmit={() => setOpen(false)}>
          <Rack />
          <ServiceDesk />
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Keep rack on</AlertDialogClose>
            <Button type="submit" variant="destructive">
              Power off
            </Button>
          </AlertDialogFooter>
        </Form>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
