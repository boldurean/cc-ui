'use client';

import { cn } from 'cn';
import { type FormEvent, type RefObject, useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Separator } from '@/registry/default/ui/separator';

type Contact = { phone: string; email: string };
type Way = keyof Contact;
type Problem = { text: string; fields: readonly Way[] };

const problemOf = ({ phone, email }: Contact): Problem | undefined => {
  const address = email.trim();
  if (address !== '' && !/^\S+@\S+\.\S+$/.test(address))
    return { text: 'Type a whole email address', fields: ['email'] };
  if (address === '' && phone.trim() === '')
    return { text: 'Add a phone or an email, one is enough', fields: ['phone', 'email'] };
  return undefined;
};

const Or = () => (
  <div className="flex items-center gap-2 text-muted-foreground text-xs leading-4">
    <Separator className="flex-1" />
    or
    <Separator className="flex-1" />
  </div>
);

type WaysProps = {
  contact: Contact;
  problem?: Problem;
  phoneRef: RefObject<HTMLInputElement | null>;
  emailRef: RefObject<HTMLInputElement | null>;
  onChange: (contact: Contact) => void;
};

// One rule for two fields: both turn red, and both point to the one line under them.
const PhoneOrEmail = ({ contact, problem, phoneRef, emailRef, onChange }: WaysProps) => {
  const ruleId = useId();

  return (
    <div className="flex flex-col gap-2">
      <Field invalid={problem?.fields.includes('phone') ?? false}>
        <FieldLabel>Phone</FieldLabel>
        <Input
          aria-describedby={ruleId}
          autoComplete="off"
          onValueChange={(phone) => onChange({ ...contact, phone })}
          placeholder="e.g. +44 113 496 0163"
          ref={phoneRef}
          type="tel"
          value={contact.phone}
        />
      </Field>
      <Or />
      <Field invalid={problem?.fields.includes('email') ?? false}>
        <FieldLabel>Email</FieldLabel>
        <Input
          aria-describedby={ruleId}
          autoComplete="off"
          inputMode="email"
          onValueChange={(email) => onChange({ ...contact, email })}
          placeholder="e.g. name@example.com"
          ref={emailRef}
          value={contact.email}
        />
      </Field>
      <p
        aria-live="polite"
        className={cn(
          'text-xs leading-4 @max-2xs:min-h-8',
          problem ? 'text-destructive-foreground' : 'text-muted-foreground'
        )}
        id={ruleId}
      >
        {problem?.text ?? 'The driver calls or writes, one is enough'}
      </p>
    </div>
  );
};

export function Fieldset9() {
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [contact, setContact] = useState<Contact>({ phone: '', email: '' });
  const [problem, setProblem] = useState<Problem>();

  // Typing takes the red away. The next press checks again.
  const change = (next: Contact) => {
    setContact(next);
    setProblem(undefined);
  };
  const book = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = problemOf(contact);
    const target = { phone: phoneRef, email: emailRef }[found?.fields.at(0) ?? 'phone'];
    setProblem(found);
    if (found) target.current?.focus();
  };

  return (
    <Form className="w-full max-w-82" onSubmit={book}>
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Delivery to Leeds</FrameTitle>
          <p className="text-muted-foreground text-sm">Rack, 42U</p>
        </FrameHeader>
        <FramePanel className="p-4">
          <Fieldset className="flex min-w-0 flex-col gap-4">
            <FieldsetLegend className="text-sm leading-5">Contact at the door</FieldsetLegend>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input autoComplete="off" defaultValue="Michael Lever" required />
              <FieldError>Type who opens the door</FieldError>
            </Field>
            <PhoneOrEmail
              contact={contact}
              emailRef={emailRef}
              onChange={change}
              phoneRef={phoneRef}
              problem={problem}
            />
          </Fieldset>
        </FramePanel>
        <FrameFooter className="px-1 pt-2 pb-1">
          <Button className="w-full" type="submit">
            Book the van
          </Button>
        </FrameFooter>
      </Frame>
    </Form>
  );
}
