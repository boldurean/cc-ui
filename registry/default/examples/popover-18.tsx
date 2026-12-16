'use client';

import { ArrowLeftIcon, CalendarIcon } from 'lucide-react';
import { cn } from 'cn';
import { useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  selectTriggerVariants,
  SelectValue,
} from '@/registry/default/ui/select';

const people = {
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
} as const;

type PersonId = keyof typeof people;
type Request = { id: string; what: string; price: number; from: PersonId };
type Day = 'from' | 'back';
type Plan = { approver: PersonId; from: Date; back: Date };
// The popover shows the form or one calendar, so no second popover lies on top of it.
type View = { step: 'form' | Day; last: 'form' | Day };

const approvers = Object.keys(people) as PersonId[];

const requests: Request[] = [
  { id: 'laptop', what: 'Laptop, 14 inch', price: 1140, from: 'michael' },
  { id: 'switch', what: 'Core switch, 48 ports', price: 2900, from: 'anton' },
  { id: 'docks', what: '2 docking stations', price: 190, from: 'anthony' },
];

const today = new Date(2026, 11, 15);
const firstPlan: Plan = {
  approver: 'fergal',
  from: new Date(2026, 11, 21),
  back: new Date(2027, 0, 4),
};
const formView: View = { step: 'form', last: 'form' };

const dayTitles = { from: 'First day away', back: 'First day back' };
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });

const dayAfter = (day: Date) => new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);

const withDay = (plan: Plan, step: Day, day: Date): Plan => {
  const next = { ...plan, [step]: day };
  return next.back > next.from ? next : { ...next, back: dayAfter(next.from) };
};

// Nobody approves their own request, so that one stays.
const goesTo = ({ approver }: Plan, { from }: Request) => from !== approver;

const noteOf = (plan: Plan) =>
  requests.every((request) => goesTo(plan, request))
    ? `The ${requests.length} requests waiting now go along.`
    : `The request from ${people[plan.approver].name} stays with you, the others go along.`;

const Face = ({ id, className }: { id: PersonId; className: string }) => (
  <Avatar aria-hidden="true" className={className}>
    <AvatarFallback className={people[id].color}>{people[id].initials}</AvatarFallback>
  </Avatar>
);

const PersonName = ({ id }: { id: PersonId }) => (
  <span className="flex items-center gap-2">
    <Face className="[--avatar-size:--spacing(5)]" id={id} />
    {people[id].name}
  </span>
);

type ApproverProps = { approver: PersonId; onChange: (approver: PersonId) => void };

const ApproverField = ({ approver, onChange }: ApproverProps) => (
  <Field>
    <FieldLabel>Who approves for me</FieldLabel>
    <Select onValueChange={(next) => onChange(next ?? approver)} value={approver}>
      <SelectTrigger>
        <SelectValue>{(id: PersonId) => <PersonName id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {approvers.map((id) => (
          <SelectItem key={id} value={id}>
            <PersonName id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type DayButtonProps = { label: string; day: Date; isLast: boolean; onPress: () => void };

const DayButton = ({ label, day, isLast, onPress }: DayButtonProps) => {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
      <Label htmlFor={id} id={`${id}-label`}>
        {label}
      </Label>
      <button
        aria-labelledby={`${id}-label ${id}`}
        // Back from the calendar, the focus returns to the day people came from.
        autoFocus={isLast}
        className={cn(selectTriggerVariants(), 'min-w-0')}
        id={id}
        onClick={onPress}
        type="button"
      >
        {dayFormat.format(day)}
        <CalendarIcon aria-hidden="true" />
      </button>
    </div>
  );
};

type StepProps = {
  draft: Plan;
  view: View;
  onDraftChange: (draft: Plan) => void;
  onGo: (step: View['step']) => void;
};

const DayStep = ({ draft, step, onDraftChange, onGo }: Omit<StepProps, 'view'> & { step: Day }) => (
  <>
    <div className="mb-1 flex h-9 items-center gap-1">
      <Button
        aria-label="Back without a change"
        onClick={() => onGo('form')}
        size="icon-sm"
        variant="ghost"
      >
        <ArrowLeftIcon aria-hidden="true" />
      </Button>
      <PopoverTitle className="text-sm leading-5">{dayTitles[step]}</PopoverTitle>
    </div>
    <Calendar
      autoFocus
      className="w-full [--cell-size:--spacing(8.5)]"
      classNames={{ day_button: 'mx-auto', month_grid: 'w-full' }}
      defaultMonth={draft[step]}
      disabled={{ before: step === 'from' ? today : dayAfter(draft.from) }}
      mode="single"
      onSelect={(day: Date) => {
        onDraftChange(withDay(draft, step, day));
        onGo('form');
      }}
      required
      selected={draft[step]}
      today={today}
      weekStartsOn={1}
    />
  </>
);

type FormStepProps = StepProps & { onCancel: () => void; onHandOver: () => void };

const FormStep = ({ draft, view, onDraftChange, onGo, onCancel, onHandOver }: FormStepProps) => (
  <div className="flex flex-col gap-4">
    <PopoverTitle className="text-sm leading-5">While I am away</PopoverTitle>
    <ApproverField
      approver={draft.approver}
      onChange={(approver) => onDraftChange({ ...draft, approver })}
    />
    <div className="flex gap-3">
      <DayButton
        day={draft.from}
        isLast={view.last === 'from'}
        label="From"
        onPress={() => onGo('from')}
      />
      <DayButton
        day={draft.back}
        isLast={view.last === 'back'}
        label="Back on"
        onPress={() => onGo('back')}
      />
    </div>
    <p aria-live="polite" className="min-h-8 text-muted-foreground text-xs leading-4">
      {noteOf(draft)}
    </p>
    <div className="flex justify-end gap-2">
      <PopoverClose onClick={onCancel} render={<Button variant="ghost" />}>
        Cancel
      </PopoverClose>
      <Button onClick={onHandOver}>Hand over</Button>
    </div>
  </div>
);

type AwayProps = { plan: Plan | null; onChange: (plan: Plan) => void };

const AwayPopover = ({ plan, onChange }: AwayProps) => {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(formView);
  // Lives outside the popup, so only Cancel forgets the choices, never a stray press.
  const [draft, setDraft] = useState(firstPlan);
  const go = (step: View['step']) => setView({ step, last: view.step });
  const change = (next: boolean) => {
    setOpen(next);
    setView(formView);
  };
  const handOver = () => {
    onChange(draft);
    change(false);
  };
  const shared = { draft, onDraftChange: setDraft, onGo: go };

  return (
    <Popover onOpenChange={change} open={open}>
      {/* A new payload makes the open popover measure itself again, so it fits the calendar. */}
      <PopoverTrigger payload={view.step} render={<Button size="sm" variant="outline" />}>
        {plan === null ? (
          'I am away'
        ) : (
          <span>
            <span className="@max-sm:sr-only">Back on </span>
            {dayFormat.format(plan.back)}
          </span>
        )}
      </PopoverTrigger>
      <PopoverPopup align="end" className="w-80">
        {view.step === 'form' ? (
          <FormStep
            {...shared}
            onCancel={() => setDraft(plan ?? firstPlan)}
            onHandOver={handOver}
            view={view}
          />
        ) : (
          <DayStep {...shared} step={view.step} />
        )}
      </PopoverPopup>
    </Popover>
  );
};

const RequestRow = ({ request, plan }: { request: Request; plan: Plan | null }) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 first:border-t-0">
    <Face className="[--avatar-size:--spacing(7)]" id={request.from} />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{request.what}</p>
      <p className="text-muted-foreground text-xs leading-4">
        {people[request.from].name} · €{request.price.toLocaleString('en')}
      </p>
    </div>
    <p className="text-muted-foreground text-sm @max-sm:hidden">
      {plan !== null && goesTo(plan, request)
        ? `Goes to ${people[plan.approver].name}`
        : 'Waits for you'}
    </p>
  </li>
);

const summaryOf = ({ approver, from, back }: Plan) =>
  `${people[approver].name} approves from ${dayFormat.format(from)}, you are back on ${weekdayFormat.format(back)} ${dayFormat.format(back)}`;

export function Popover18() {
  const [plan, setPlan] = useState<Plan | null>(null);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 py-0 ps-4 pe-2">
        <FrameTitle>Waiting for your approval</FrameTitle>
        <AwayPopover onChange={setPlan} plan={plan} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {requests.map((request) => (
            <RequestRow key={request.id} plan={plan} request={request} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p
          aria-live="polite"
          className="text-muted-foreground text-sm @max-md:min-h-10 @max-xs:min-h-15"
        >
          {plan === null ? 'You approve all of these yourself' : summaryOf(plan)}
        </p>
      </FrameFooter>
    </Frame>
  );
}
