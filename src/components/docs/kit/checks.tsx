import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { SelectButton } from '@/registry/default/ui/select';
import { CheckIcon, MousePointer2Icon } from 'lucide-react';
import { cn } from 'cn';

// How we check our own examples, as small pictures, and what we have not checked yet.

const Widths = () => (
  <div className="flex w-62 max-w-full flex-col gap-2.5">
    <Card>
      <CardPanel className="flex flex-col gap-3 p-4">
        <Field>
          <FieldLabel>For</FieldLabel>
          <Input defaultValue="Anton Klymko" />
        </Field>
        <Button className="w-full">Order laptop</Button>
      </CardPanel>
    </Card>
    <p className="flex items-center gap-2 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
      320 px
    </p>
  </div>
);

const sites = ['Dublin', 'Leeds', 'Bristol'];

const Press = () => (
  <div className="relative flex w-55 max-w-full flex-col gap-1">
    <SelectButton>Dublin</SelectButton>
    <ul className="rounded-xl border bg-popover p-1 text-sm text-popover-foreground shadow-lg/5">
      {sites.map((site, index) => (
        <li key={site} className="flex h-7 items-center justify-between px-2">
          {site}
          {index === 0 ? <CheckIcon className="size-4" /> : null}
        </li>
      ))}
    </ul>
    <MousePointer2Icon className="absolute top-4 right-8 size-5 fill-foreground stroke-background" />
  </div>
);

const Rules = () => (
  <div className="flex w-75 max-w-full flex-col gap-2 text-[13px] leading-4.5">
    <p className="rounded-lg border bg-background px-3.5 py-3 font-mono text-muted-foreground">
      <span className="underline decoration-destructive decoration-wavy underline-offset-4">
        {'<Button>'}
      </span>
      <span className="text-foreground">OK</span>
      {'</Button>'}
    </p>
    <p className="rounded-lg border bg-background px-3.5 py-2.5 text-foreground">
      “OK” leaves people to guess what happens.
      <span className="block text-muted-foreground">Start with a verb and name the result.</span>
    </p>
  </div>
);

const ScreenReader = () => (
  <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
    <Button variant="outline">Order laptop</Button>“Order laptop, button”
  </div>
);

type Check = { title: string; text: string; picture: ReactNode; open?: boolean };

export const checks: readonly Check[] = [
  {
    title: 'On every width',
    text: 'Each scene is measured at 14 widths, from 320 to 2560 px, on every change.',
    picture: <Widths />,
  },
  {
    title: 'With a real press',
    text: 'A mouse pressed every button that opens a popup, and we watched each frame.',
    picture: <Press />,
  },
  {
    title: 'With lint rules',
    text: 'Eight rules read every example, each time something changes.',
    picture: <Rules />,
  },
  {
    title: 'Not yet: real screen readers',
    text: 'We read the names in the code, but nobody has listened to every page.',
    picture: <ScreenReader />,
    open: true,
  },
];

export const Checks = () => (
  <div className="not-prose my-6 grid gap-x-5 gap-y-7 sm:grid-cols-2">
    {checks.map(({ title, text, picture, open }) => (
      <figure key={title} className="m-0 flex min-w-0 flex-col gap-3">
        <div
          inert
          className={cn(
            'flex h-52 items-center justify-center overflow-hidden rounded-2xl px-4',
            open ? 'border border-dashed border-muted-foreground/32' : 'bg-muted'
          )}
        >
          {picture}
        </div>
        <figcaption className="text-sm leading-5 text-muted-foreground">
          <strong className="block font-semibold text-foreground">{title}</strong>
          {text}
        </figcaption>
      </figure>
    ))}
  </div>
);
