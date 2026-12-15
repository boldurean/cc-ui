'use client';

import { XIcon } from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

// The one in the middle comes last, so it stands in front.
const figures = [
  { place: 'translate(30 31)', ground: 'fill-jade-500/12', person: 'fill-jade-500/25' },
  { place: 'translate(110 31)', ground: 'fill-iris-500/12', person: 'fill-iris-500/25' },
  {
    place: 'translate(70 29) scale(1.18)',
    ground: 'fill-cobalt-500/12',
    person: 'fill-cobalt-500/25',
  },
];

const ThreePeople = () => (
  <svg aria-hidden="true" className="h-14.5 w-35" viewBox="0 0 140 58">
    {figures.map(({ place, ground, person }) => (
      <g key={place} transform={place}>
        <circle className="fill-background" r="24.5" />
        <circle className={ground} r="22" />
        <g className={person}>
          <circle cy="-5" r="6.5" />
          <path d="M-13 17.75C-12 8 -6 5 0 5S12 8 13 17.75A22 22 0 0 1 -13 17.75Z" />
        </g>
      </g>
    ))}
  </svg>
);

const NoPeople = () => (
  <Empty className="min-h-64 px-4 py-8 md:py-8">
    <EmptyHeader className="max-w-50">
      <EmptyMedia>
        <ThreePeople />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">No people in Dublin yet</EmptyTitle>
      <EmptyDescription>Invite the people who order, build and fix with you.</EmptyDescription>
    </EmptyHeader>
  </Empty>
);

type InvitesProps = { emails: string[]; onTakeBack: (email: string) => void };

const Invites = ({ emails, onTakeBack }: InvitesProps) => (
  <ul className="min-h-64">
    {emails.map((email) => (
      <li className="flex items-center gap-3 border-t py-3 ps-4 pe-2 first:border-t-0" key={email}>
        <Avatar aria-hidden="true">
          <AvatarFallback className="text-muted-foreground uppercase">{email.at(0)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-sm leading-5">{email}</p>
          <p className="text-muted-foreground text-xs leading-4">Invite sent</p>
        </div>
        <Button
          aria-label={`Take back the invite to ${email}`}
          onClick={() => onTakeBack(email)}
          size="icon"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </li>
    ))}
  </ul>
);

const InviteForm = ({ onInvite }: { onInvite: (email: string) => void }) => {
  const [email, setEmail] = useState('');
  const input = useRef<HTMLInputElement | null>(null);

  const invite = (event: FormEvent) => {
    event.preventDefault();
    input.current?.focus();
    if (email === '') return;
    onInvite(email);
    setEmail('');
  };

  return (
    <Form className="border-t p-4" onSubmit={invite}>
      <Field className="items-stretch" name="email">
        <FieldLabel>Email</FieldLabel>
        <div className="flex gap-2">
          <Input
            autoComplete="off"
            onValueChange={setEmail}
            placeholder="name@example.com"
            ref={input}
            type="email"
            value={email}
          />
          <Button type="submit">Invite</Button>
        </div>
        <FieldError>Type a full email, like name@example.com</FieldError>
      </Field>
    </Form>
  );
};

export function Empty8() {
  const [emails, setEmails] = useState<string[]>([]);

  return (
    <div className="w-full max-w-82 overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div aria-live="polite">
        {emails.length > 0 ? (
          <Invites
            emails={emails}
            onTakeBack={(email) => setEmails(emails.filter((other) => other !== email))}
          />
        ) : (
          <NoPeople />
        )}
      </div>
      <InviteForm onInvite={(email) => setEmails([...new Set([...emails, email])])} />
    </div>
  );
}
