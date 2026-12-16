'use client';

import { MapPinIcon, PlusIcon } from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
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
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';

const PinTile = () => (
  <span
    aria-hidden="true"
    className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background shadow-sm/5"
  >
    <MapPinIcon className="size-4.5" />
  </span>
);

const SiteMap = () => (
  <div aria-hidden="true" className="relative flex items-center justify-center">
    <svg className="h-22 w-54 rounded-xl bg-muted" viewBox="0 0 216 88">
      <g className="fill-none stroke-background">
        <path d="M0 60C44 52 60 34 108 40S176 62 216 42" strokeWidth="8" />
        <path d="M56 0L68 88M160 0C152 32 164 58 154 88" strokeWidth="6" />
      </g>
      <g className="fill-foreground/6">
        <rect height="18" rx="4" width="24" x="18" y="16" />
        <rect height="16" rx="4" width="22" x="178" y="14" />
        <rect height="12" rx="4" width="26" x="176" y="64" />
        <rect height="10" rx="4" width="28" x="24" y="68" />
      </g>
    </svg>
    <span className="absolute">
      <PinTile />
    </span>
  </div>
);

const NoSites = () => (
  <Empty className="min-h-70 gap-5 px-4 py-7 md:py-7">
    <EmptyHeader className="max-w-72">
      <EmptyMedia>
        <SiteMap />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">No sites yet</EmptyTitle>
      <EmptyDescription>
        Add the first place where you keep equipment. Stock and deliveries start from there.
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <DialogTrigger render={<Button />}>
        <PlusIcon aria-hidden="true" />
        Add site
      </DialogTrigger>
    </EmptyContent>
  </Empty>
);

const SiteList = ({ sites }: { sites: string[] }) => (
  <ul className="min-h-70">
    {sites.map((site) => (
      <li className="flex items-center gap-3 border-b px-4 py-3" key={site}>
        <PinTile />
        <div className="min-w-0">
          <p className="truncate font-medium text-sm leading-5">{site}</p>
          <p className="text-muted-foreground text-xs leading-4">No equipment yet</p>
        </div>
      </li>
    ))}
  </ul>
);

type SiteFormProps = { sites: string[]; onAdd: (site: string) => void };

const SiteForm = ({ sites, onAdd }: SiteFormProps) => {
  const [name, setName] = useState('');
  const site = name.trim();

  const add = (event: FormEvent) => {
    event.preventDefault();
    onAdd(site);
  };

  return (
    <Form className="contents" onSubmit={add}>
      <DialogPanel>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input
            autoComplete="off"
            onValueChange={setName}
            placeholder="e.g. Dublin"
            value={name}
          />
        </Field>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button disabled={site === '' || sites.includes(site)} type="submit">
          Add site
        </Button>
      </DialogFooter>
    </Form>
  );
};

export function Empty2() {
  const [sites, setSites] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const addAnother = useRef<HTMLButtonElement | null>(null);

  const addSite = (site: string) => {
    setSites([...sites, site]);
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <Frame className="w-full max-w-md">
        <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
          <FrameTitle>Sites</FrameTitle>
          {sites.length > 0 && (
            <DialogTrigger ref={addAnother} render={<Button size="sm" variant="outline" />}>
              <PlusIcon aria-hidden="true" />
              Add site
            </DialogTrigger>
          )}
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          {sites.length > 0 ? <SiteList sites={sites} /> : <NoSites />}
        </FramePanel>
      </Frame>
      {/* The first button goes away with the empty state, so focus moves to the one that stays. */}
      <DialogPopup className="sm:max-w-96" finalFocus={addAnother} showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Add a site</DialogTitle>
          <DialogDescription>A place where you keep equipment.</DialogDescription>
        </DialogHeader>
        <SiteForm onAdd={addSite} sites={sites} />
      </DialogPopup>
    </Dialog>
  );
}
