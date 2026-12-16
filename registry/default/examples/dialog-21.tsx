'use client';

import { PlusIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

const firstPeople = ['v.boldurean@example.com', 'tim.collins@example.com'];

const initials = (email: string) =>
  email
    .split('@')
    .at(0)
    ?.split('.')
    .map((name) => name.at(0))
    .join('')
    .toUpperCase();

const People = ({ emails }: { emails: readonly string[] }) => (
  <ul className="flex flex-col gap-3 text-sm">
    {emails.map((email) => (
      <li className="flex items-center gap-3" key={email}>
        <Avatar>
          <AvatarFallback>{initials(email)}</AvatarFallback>
        </Avatar>
        {email}
      </li>
    ))}
  </ul>
);

const Invite = ({ onInvite }: { onInvite: (email: string) => void }) => {
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onInvite(String(new FormData(event.currentTarget).get('email')));
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger render={<Button className="sm:me-auto" variant="ghost" />}>
        <PlusIcon />
        Invite by email…
      </DialogTrigger>
      <DialogPopup className="sm:max-w-96" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Invite by email</DialogTitle>
        </DialogHeader>
        <Form className="contents" onSubmit={handleSubmit}>
          <DialogPanel>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input placeholder="name@example.com" required type="email" />
              <FieldDescription>They can see this order, and nothing else.</FieldDescription>
              <FieldError>Enter a full address, such as name@example.com.</FieldError>
            </Field>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Invite</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
};

export const Dialog21 = () => {
  const [emails, setEmails] = useState<readonly string[]>(firstPeople);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Share order…</DialogTrigger>
      <DialogPopup className="sm:max-w-110" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Share order PO-48213</DialogTitle>
          <DialogDescription>These people get an email when it moves.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <People emails={emails} />
        </DialogPanel>
        <DialogFooter>
          <Invite
            onInvite={(email) =>
              setEmails((current) => [...current.filter((known) => known !== email), email])
            }
          />
          <DialogClose render={<Button />}>Close</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
