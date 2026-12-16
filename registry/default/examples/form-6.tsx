'use client';

import { type FormEvent, type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from '@/registry/default/ui/combobox';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const colleagues = [
  'fergal.coffey@example.com',
  'michael.lever@example.com',
  'tim.collins@example.com',
];

const sites = ['Dublin', 'Cork', 'Leeds', 'Bristol'];

const roles = [
  { id: 'order', name: 'Order and move equipment', note: 'For purchasing and the service desk' },
  { id: 'visit', name: 'See their own visits', note: 'For field engineers' },
  { id: 'all', name: 'Do everything', note: 'For site leads' },
];

const looksLikeEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text);

// A whole email that is not in the list yet becomes a choice of its own, so Enter takes it.
const choicesFor = (typed: string, emails: string[]) => {
  const known = [...new Set([...colleagues, ...emails])];
  return looksLikeEmail(typed) && !known.includes(typed) ? [...known, typed] : known;
};

const inviteCount = (count: number) => `${count} ${count === 1 ? 'invite' : 'invites'}`;

type EmailsFieldProps = { emails: string[]; onChange: (emails: string[]) => void };

const EmailsField = ({ emails, onChange }: EmailsFieldProps) => {
  const [typed, setTyped] = useState('');

  // Enter on half an email would send the form too early.
  const keepForm = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && typed !== '') event.preventDefault();
  };

  return (
    <Field name="emails">
      <FieldLabel>Emails</FieldLabel>
      <Combobox
        autoHighlight
        inputValue={typed}
        items={choicesFor(typed.trim(), emails)}
        multiple
        onInputValueChange={setTyped}
        onValueChange={onChange}
        required
        value={emails}
      >
        <ComboboxChips>
          <ComboboxValue>
            {(chosen: string[]) => (
              <>
                {chosen.map((email) => (
                  <ComboboxChip
                    aria-label={email}
                    key={email}
                    removeProps={{ 'aria-label': `Remove ${email}` }}
                  >
                    {email}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  onKeyDown={keepForm}
                  placeholder={chosen.length > 0 ? undefined : 'e.g. tim.collins@example.com'}
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxPopup>
          <ComboboxEmpty>Type the whole email</ComboboxEmpty>
          <ComboboxList>
            {(email: string) => (
              <ComboboxItem key={email} value={email}>
                {email}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription>Press Enter after each one</FieldDescription>
      <FieldError>Add at least one email</FieldError>
    </Field>
  );
};

type SiteFieldProps = { site: string; onChange: (site: string) => void };

const SiteField = ({ site, onChange }: SiteFieldProps) => (
  <Field name="site">
    <FieldLabel>Site</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? site)} value={site}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {sites.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const RoleField = () => (
  <Field name="role" render={(props) => <Fieldset {...props} />}>
    <FieldsetLegend className="font-medium text-sm leading-4">They can</FieldsetLegend>
    <RadioGroup className="gap-3.5 pt-1" defaultValue="order">
      {roles.map(({ id, name, note }) => (
        <FieldItem className="flex-col gap-1" key={id}>
          <FieldLabel className="font-normal">
            <Radio value={id} />
            {name}
          </FieldLabel>
          <FieldDescription className="ps-6.5 sm:ps-6">{note}</FieldDescription>
        </FieldItem>
      ))}
    </RadioGroup>
  </Field>
);

export function Form6() {
  const [emails, setEmails] = useState(['michael.lever@example.com', 'fergal.coffey@example.com']);
  const [site, setSite] = useState('Dublin');
  const [answer, setAnswer] = useState('');
  const [round, setRound] = useState(0);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer(`${inviteCount(emails.length)} sent for ${site}`);
    setEmails([]);
    setRound(round + 1);
  };

  return (
    <Form className="flex w-full max-w-82 flex-col gap-5" onSubmit={send}>
      <p className="font-bold font-heading text-xl leading-6">Invite people</p>
      {/* With a new key the field starts empty and does not complain about it. */}
      <EmailsField emails={emails} key={round} onChange={setEmails} />
      <SiteField onChange={setSite} site={site} />
      <RoleField />
      <div className="flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {answer}
        </p>
        <Button type="submit">
          {emails.length === 0 ? 'Send invites' : `Send ${inviteCount(emails.length)}`}
        </Button>
      </div>
    </Form>
  );
}
