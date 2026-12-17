/* oxlint-disable cc-ui/icon-button-name, cc-ui/button-words, cc-ui/field-label, cc-ui/read-only-field
   -- The left picture of each pair shows what our own rules find. */
import { Trash2Icon, Volume2Icon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Finding } from '@/components/docs/check/read-code';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { cn } from 'cn';

type Words = string | ((data: Finding['data']) => string);

export type Advice = {
  /** What is wrong, and what to do about it, next to the line. */
  title: Words;
  fix: Words;
  /** The guideline behind it, with a wrong and a right picture. */
  rule: string;
  why: string;
  guide: { slug: string; name: string };
  dont: ReactNode;
  good: ReactNode;
};

/** What a screen reader says, as a small dark bubble. */
export const Says = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      'flex w-max items-center gap-1.5 rounded-lg bg-gray-950 px-2.5 py-1.5 text-[13px] leading-4.5 font-medium text-white dark:bg-gray-50 dark:text-gray-950',
      className
    )}
  >
    <Volume2Icon aria-hidden="true" className="size-3.5" />
    {children}
  </span>
);

const Stack = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col items-center gap-2.5">{children}</div>
);

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap justify-center gap-2">{children}</div>
);

// A window in plain shapes, where only its first line matters.
const Window = ({ children }: { children: ReactNode }) => (
  <div className="flex w-45 flex-col gap-2 rounded-xl border bg-popover p-3.5 shadow-md/5">
    {children}
    <span className="h-1.5 w-full rounded-full bg-foreground/12" />
    <span className="h-1.5 w-2/3 rounded-full bg-foreground/12" />
  </div>
);

const Popover = ({ className }: { className: string }) => (
  <div className="relative h-20 w-40">
    <span className="absolute inset-x-12 top-0 h-6 rounded-md border bg-background" />
    <span
      className={cn('absolute top-8 h-12 rounded-lg border bg-popover shadow-md/5', className)}
    />
  </div>
);

const order: Partial<Record<number, string>> = { 2: 'second', 3: 'third', 4: 'fourth' };

const buttonGuide = { slug: 'button', name: 'Button' };
const inputGuide = { slug: 'input', name: 'Input' };

export const advice: Record<string, Advice> = {
  'icon-button-name': {
    title: 'The button has no name',
    fix: 'Add an aria-label that says what it does.',
    rule: 'Name every icon button',
    why: 'An icon alone can mean several things, and a screen reader reads it as just “button”. Give it a short name.',
    guide: buttonGuide,
    dont: (
      <Stack>
        <Says>“Button”</Says>
        <Button size="icon" variant="outline">
          <Trash2Icon />
        </Button>
      </Stack>
    ),
    good: (
      <Stack>
        <Says>“Delete the order, button”</Says>
        <Button aria-label="Delete the order" size="icon" variant="outline">
          <Trash2Icon />
        </Button>
      </Stack>
    ),
  },
  'overlay-title': {
    title: 'It opens without a title',
    fix: ({ title }) => `Put a ${title} inside.`,
    rule: 'Name the task in the title',
    why: 'A title tells people what they are doing, even after they look away. Without one, a screen reader opens the window and says nothing about it.',
    guide: { slug: 'dialog', name: 'Dialog' },
    dont: (
      <Window>
        <span className="text-xs">Delete this order?</span>
      </Window>
    ),
    good: (
      <Window>
        <strong className="text-sm font-semibold">Delete this order?</strong>
      </Window>
    ),
  },
  'field-label': {
    title: 'The field has no label',
    fix: 'Put a label above it. A placeholder is not enough.',
    rule: 'Give every input a visible label',
    why: 'A placeholder is gone as soon as people type, and with it the name of the box.',
    guide: inputGuide,
    dont: <Input className="w-45" placeholder="Serial number" defaultValue="C02-7781" />,
    good: (
      <Field className="w-45">
        <FieldLabel>Serial number</FieldLabel>
        <Input defaultValue="C02-7781" />
      </Field>
    ),
  },
  'button-words': {
    title: ({ words }) => `“${words}” leaves people to guess`,
    fix: 'Start with a verb and name the result.',
    rule: 'Avoid Yes, No and OK',
    why: 'A dialog that asks about a delete and offers Yes leaves people to guess what Yes does. Name the result.',
    guide: buttonGuide,
    dont: (
      <Row>
        <Button variant="outline">No</Button>
        <Button variant="destructive">Yes</Button>
      </Row>
    ),
    good: (
      <Row>
        <Button variant="outline">Keep the order</Button>
        <Button variant="destructive">Delete the order</Button>
      </Row>
    ),
  },
  'one-main-button': {
    title: ({ count }) => `A ${order[Number(count)] ?? 'another'} main button`,
    fix: 'Keep one filled. Give the others variant="outline".',
    rule: 'Fill one button per view',
    why: 'The filled button is the one the page exists for. With two of them, people can’t see which one matters.',
    guide: buttonGuide,
    dont: (
      <Row>
        <Button>Save draft</Button>
        <Button>Send order</Button>
      </Row>
    ),
    good: (
      <Row>
        <Button variant="outline">Save draft</Button>
        <Button>Send order</Button>
      </Row>
    ),
  },
  'read-only-field': {
    title: 'It looks read-only, and people can change it',
    fix: 'Take off readOnly. Use inputMode="none" to keep the phone keyboard away.',
    rule: 'Keep read-only for what nobody can change',
    why: 'A read-only field is a flat gray plate. People pass it by, and never find out that a press changes it.',
    guide: inputGuide,
    dont: (
      <Input
        aria-label="Shortcut"
        className="w-45"
        onClick={() => undefined}
        readOnly
        value="⌘ K"
      />
    ),
    good: <Input aria-label="Shortcut" className="w-45" inputMode="none" defaultValue="⌘ K" />,
  },
  'popover-width': {
    title: 'This popover opens beside its trigger',
    fix: 'Take max-w-(--available-width) off. It stays inside the screen by itself.',
    rule: 'Let a popover open at its trigger',
    why: 'While a popover is measured, that width means “as narrow as the content”, so it lands in the wrong place.',
    guide: { slug: 'popover', name: 'Popover' },
    dont: <Popover className="left-26 w-14" />,
    good: <Popover className="inset-x-4" />,
  },
  'tooltip-on-disabled': {
    title: 'Nobody can open this tooltip',
    fix: ({ fix }) => String(fix),
    rule: 'Say why a button is off',
    why: 'A disabled button takes no focus and no hover, so its tooltip never shows and people never learn what is missing.',
    guide: { slug: 'tooltip', name: 'Tooltip' },
    dont: <Button disabled>Send order</Button>,
    good: (
      <Stack>
        <span className="rounded-md border bg-popover px-2 py-1 text-xs shadow-md/5">
          Add a laptop first
        </span>
        <Button disabled focusableWhenDisabled>
          Send order
        </Button>
      </Stack>
    ),
  },
};

export const say = (words: Words, data: Finding['data']) =>
  typeof words === 'string' ? words : words(data);
