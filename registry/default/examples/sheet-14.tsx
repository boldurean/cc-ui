'use client';

import { CheckIcon, CircleAlertIcon } from 'lucide-react';
import { type FormEvent, type ReactNode, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Sheet,
  SheetClose,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';
import { Textarea } from '@/registry/default/ui/textarea';

const fiberCable = {
  name: 'Fiber cable, 3 m',
  number: 'PC-204',
  supplier: 'Hartmann',
  price: '6.00',
  shelf: 'B4',
  limit: '40',
  note: 'Keep the caps on until it is plugged in',
  photo: 'From 3 June',
};

type Part = typeof fiberCable;

const suppliers = ['Hartmann', 'Northlink'];

const taken = [
  { number: 'PC-204', part: 'the patch cable' },
  { number: 'PS-118', part: 'the power cable set' },
  { number: 'RK-220', part: 'the rail kit' },
];

const nameProblem = (name: string) => (name.trim() === '' ? 'Every part needs a name' : undefined);

const numberProblem = (text: string) => {
  const number = text.trim().toUpperCase();
  const owner = taken.find((other) => other.number === number);
  if (number === '') return 'Every part needs a number';
  return owner === undefined ? undefined : `${number} is ${owner.part}. This one was FC-210.`;
};

const toFix = (count: number) =>
  count === 0 ? 'Ready to save' : `${count} ${count === 1 ? 'field' : 'fields'} to fix`;

const CableDrawing = () => (
  <svg
    aria-hidden="true"
    className="size-10 text-muted-foreground"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="1.5"
    viewBox="0 0 40 40"
  >
    <circle cx="18" cy="18" r="12" />
    <circle cx="18" cy="18" r="9" />
    <path d="M18 33C9.7 33 3 26.3 3 18M18 33h9" />
    <rect className="fill-background" height="6" rx="1.5" width="8" x="27" y="30" />
  </svg>
);

type ValueProps = { value: string; onChange: (value: string) => void };

const Photo = ({ value, onChange }: ValueProps) => {
  const picker = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-3">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-muted">
        <CableDrawing />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">Photo</p>
        <p aria-live="polite" className="truncate text-muted-foreground text-xs leading-4">
          {value}
        </p>
      </div>
      <input
        accept="image/*"
        aria-label="New photo"
        className="hidden"
        onChange={(event) => onChange(event.target.files?.item(0)?.name ?? value)}
        ref={picker}
        type="file"
      />
      <Button
        aria-label="Change photo"
        onClick={() => picker.current?.click()}
        size="sm"
        type="button"
        variant="outline"
      >
        Change
      </Button>
    </div>
  );
};

type TextFieldProps = ValueProps & { label: string; problem?: string; children?: ReactNode };

const TextField = ({ label, value, onChange, problem, children }: TextFieldProps) => (
  <Field invalid={problem !== undefined}>
    <FieldLabel>{label}</FieldLabel>
    <InputGroup>
      <InputGroupInput autoComplete="off" onValueChange={onChange} value={value} />
      {children}
    </InputGroup>
    <FieldError errors={[problem]} />
  </Field>
);

const Unit = ({ children }: { children: ReactNode }) => (
  <InputGroupAddon align="inline-end">
    <InputGroupText>{children}</InputGroupText>
  </InputGroupAddon>
);

const SupplierField = ({ value, onChange }: ValueProps) => (
  <Field>
    <FieldLabel>Supplier</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {suppliers.map((supplier) => (
          <SelectItem key={supplier} value={supplier}>
            {supplier}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type FieldsProps = { part: Part; onChange: (part: Part) => void };

const PartFields = ({ part, onChange }: FieldsProps) => {
  const problem = numberProblem(part.number);
  const bind = (key: keyof Part) => ({
    value: part[key],
    onChange: (value: string) => onChange({ ...part, [key]: value }),
  });

  return (
    <SheetPanel className="flex flex-col gap-5">
      <Photo {...bind('photo')} />
      <TextField label="Name" problem={nameProblem(part.name)} {...bind('name')} />
      <TextField label="Part number" problem={problem} {...bind('number')}>
        <InputGroupAddon align="inline-end">
          {problem === undefined ? (
            <CheckIcon aria-hidden="true" className="text-success-foreground" />
          ) : (
            <CircleAlertIcon aria-hidden="true" className="text-destructive-foreground" />
          )}
        </InputGroupAddon>
      </TextField>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5">
        <SupplierField {...bind('supplier')} />
        <TextField label="Price" {...bind('price')}>
          <InputGroupAddon>
            <InputGroupText>€</InputGroupText>
          </InputGroupAddon>
          <Unit>each</Unit>
        </TextField>
        <TextField label="Shelf" {...bind('shelf')} />
        <TextField label="Order under" {...bind('limit')}>
          <Unit>pieces</Unit>
        </TextField>
      </div>
      <Field>
        <FieldLabel>Note</FieldLabel>
        <Textarea
          onChange={(event) => onChange({ ...part, note: event.target.value })}
          value={part.note}
        />
      </Field>
    </SheetPanel>
  );
};

type EditorProps = FieldsProps & { onCancel: () => void; onSave: () => void };

const PartEditor = ({ part, onChange, onCancel, onSave }: EditorProps) => {
  const problems = [nameProblem(part.name), numberProblem(part.number)].filter(
    (problem) => problem !== undefined
  );
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave();
  };

  return (
    <Form className="contents" onSubmit={save}>
      <PartFields onChange={onChange} part={part} />
      <SheetFooter className="sm:items-center">
        <p
          aria-live="polite"
          className="text-muted-foreground text-sm max-sm:text-center sm:me-auto"
        >
          {toFix(problems.length)}
        </p>
        <SheetClose onClick={onCancel} render={<Button variant="outline" />}>
          Cancel
        </SheetClose>
        <Button disabled={problems.length > 0} type="submit">
          Save part
        </Button>
      </SheetFooter>
    </Form>
  );
};

export function Sheet14() {
  const [open, setOpen] = useState(false);
  const [part, setPart] = useState(fiberCable);
  // The draft lives outside the popup, so only Cancel forgets it.
  const [draft, setDraft] = useState(part);
  const save = () => {
    setPart(draft);
    setOpen(false);
  };

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger render={<Button variant="outline" />}>Edit part…</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Edit part</SheetTitle>
        </SheetHeader>
        <PartEditor
          onCancel={() => setDraft(part)}
          onChange={setDraft}
          onSave={save}
          part={draft}
        />
      </SheetPopup>
    </Sheet>
  );
}
