'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogCreateHandle,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  type DialogPrimitive,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldCard, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

const personDialog = DialogCreateHandle();

const people = [
  { id: 'person-maya', name: 'Maya Lind', role: 'Facilities' },
  { id: 'person-omar', name: 'Omar Haddad', role: 'Finance' },
  { id: 'person-lena', name: 'Lena Brook', role: 'Warehouse' },
];

const findPerson = (id: string | null) => people.find((person) => person.id === id);

export const Dialog8 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  const person = findPerson(triggerId);

  // Keep the last trigger while the dialog closes, so its fields stay during the fade.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: DialogPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const editNewest = () => {
    setTriggerId('person-lena');
    setOpen(true);
  };

  return (
    <div className="flex w-72 max-w-full flex-col gap-3">
      <ul className="flex flex-col divide-y rounded-xl border">
        {people.map(({ id, name, role }) => (
          <li className="flex items-center justify-between gap-2 py-1 ps-3 pe-1" key={id}>
            <span className="text-sm">
              {name} <span className="text-muted-foreground">· {role}</span>
            </span>
            <DialogTrigger
              handle={personDialog}
              id={id}
              render={<Button aria-label={`Edit ${name}`} variant="ghost" />}
            >
              Edit…
            </DialogTrigger>
          </li>
        ))}
      </ul>
      <Button className="self-center" onClick={editNewest} size="sm" variant="outline">
        Edit the newest person
      </Button>

      <Dialog
        handle={personDialog}
        onOpenChange={handleOpenChange}
        open={open}
        triggerId={triggerId}
      >
        <DialogPopup className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit {person?.name}</DialogTitle>
            <DialogDescription>The team shows next to their name on every order.</DialogDescription>
          </DialogHeader>
          <Form className="contents" key={person?.id} onSubmit={(event) => event.preventDefault()}>
            <DialogPanel>
              <FieldCard>
                <Field>
                  <FieldLabel>Team</FieldLabel>
                  <Input defaultValue={person?.role} type="text" />
                </Field>
              </FieldCard>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </Form>
        </DialogPopup>
      </Dialog>
    </div>
  );
};
