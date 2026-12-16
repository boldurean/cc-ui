'use client';

import { CheckIcon, ChevronLeftIcon } from 'lucide-react';
import { type FormEvent, type ReactNode, useState } from 'react';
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
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';

const managers = [
  { value: 'vasilii', label: 'Vasilii Boldurean', initials: 'VB' },
  { value: 'tim', label: 'Tim Collins', initials: 'TC' },
  { value: 'michael', label: 'Michael Lever', initials: 'ML' },
];
const times = ['6:00', '7:00', '8:00', '16:00', '17:00', '18:00'];

const Address = () => (
  <>
    <Field>
      <FieldLabel>Street</FieldLabel>
      <Input defaultValue="8 Dock Road" />
    </Field>
    <Field>
      <FieldLabel>Town</FieldLabel>
      <Input defaultValue="Dublin" />
    </Field>
  </>
);

const Time = ({ label, first }: { label: string; first: string }) => (
  <Field className="min-w-0 flex-1">
    <FieldLabel>{label}</FieldLabel>
    <Select defaultValue={first}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {times.map((time) => (
          <SelectItem key={time} value={time}>
            {time}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const People = () => (
  <>
    <Field>
      <FieldLabel>Site manager</FieldLabel>
      <Select defaultValue="vasilii" items={managers}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {managers.map(({ value, label, initials }) => (
            <SelectItem key={value} value={value}>
              <span className="flex items-center gap-2">
                <Avatar className="size-5">
                  <AvatarFallback className="text-[10px]">{initials}</AvatarFallback>
                </Avatar>
                {label}
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <FieldDescription>Gets an email about every late delivery.</FieldDescription>
    </Field>
    <div className="flex gap-3">
      <Time first="7:00" label="Opens" />
      <Time first="16:00" label="Closes" />
    </div>
  </>
);

const Rule = ({ label, note }: { label: string; note: string }) => (
  <Field className="flex-row items-center justify-between gap-4">
    <div className="flex flex-col gap-1">
      <FieldLabel>{label}</FieldLabel>
      <FieldDescription>{note}</FieldDescription>
    </div>
    <Switch defaultChecked />
  </Field>
);

const Rules = () => (
  <>
    <Rule label="Ask before big orders" note="The manager approves anything over €1,000." />
    <Rule label="Deliver on Saturdays" note="Our truck comes before noon." />
  </>
);

const steps: readonly { name: string; content: ReactNode }[] = [
  { name: 'Address', content: <Address /> },
  { name: 'People', content: <People /> },
  { name: 'Rules', content: <Rules /> },
];

const Steps = ({ current }: { current: number }) => (
  <ol aria-label="Steps" className="flex gap-2">
    {steps.map(({ name }, index) => (
      <li
        aria-current={index === current ? 'step' : undefined}
        className="flex flex-1 flex-col gap-2 text-muted-foreground text-xs before:h-1 before:rounded-full before:bg-foreground/10 before:transition-colors aria-[current=step]:font-semibold aria-[current=step]:text-foreground aria-[current=step]:before:bg-primary data-done:before:bg-primary"
        data-done={index < current ? '' : undefined}
        key={name}
      >
        <span className="flex items-center gap-1">
          {index < current ? <CheckIcon aria-label="Done" className="size-3 text-primary" /> : null}
          {name}
        </span>
      </li>
    ))}
  </ol>
);

export const Dialog16 = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(1);
  const last = current === steps.length - 1;

  // Enter in a field does the same as the main button.
  const goOn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(!last);
    setCurrent(last ? current : current + 1);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Add a site…</DialogTrigger>
      {/* The popup and every step stay on the page, so nothing people filled in gets lost. */}
      <DialogPopup
        className="sm:max-w-115"
        portalProps={{ keepMounted: true }}
        showCloseButton={false}
      >
        <DialogHeader>
          <DialogTitle>Add a site</DialogTitle>
          <DialogDescription>Orders can go there as soon as you finish.</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={goOn}>
          <DialogPanel className="flex min-h-58 flex-col gap-5">
            <Steps current={current} />
            {steps.map(({ name, content }, index) => (
              <div className={index === current ? 'flex flex-col gap-5' : 'hidden'} key={name}>
                {content}
              </div>
            ))}
          </DialogPanel>
          <DialogFooter>
            <Button
              className="sm:me-auto"
              disabled={current === 0}
              onClick={() => setCurrent((step) => step - 1)}
              variant="ghost"
            >
              <ChevronLeftIcon />
              Back
            </Button>
            <DialogClose render={<Button variant="ghost" />}>Finish later</DialogClose>
            <Button type="submit">{last ? 'Add site' : 'Next'}</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
};
