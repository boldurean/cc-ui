'use client';

import { BookmarkIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const me = {
  initials: 'VB',
  color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};
const fergal = {
  initials: 'FC',
  color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
};
const otherOffersSaved = 2;

const LaptopDrawing = () => (
  <svg
    aria-hidden="true"
    className="h-26 w-43 fill-background stroke-muted-foreground"
    strokeLinejoin="round"
    viewBox="0 0 172 104"
  >
    <rect height="86" rx="6" strokeWidth="1.25" width="130" x="21" y="1" />
    <rect className="fill-muted" height="74" rx="2" width="118" x="27" y="7" />
    <path d="M21 88v4M151 88v4" strokeWidth="1.25" />
    <path d="M5 92h162l-5 7.5a4 4 0 0 1-3.3 1.8H13.3A4 4 0 0 1 10 99.5Z" strokeWidth="1.25" />
    <path className="fill-muted" d="M70 92h32l-2 3H72Z" />
  </svg>
);

const SaveToggle = ({ saved, onSave }: { saved: boolean; onSave: (saved: boolean) => void }) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Toggle
          aria-label="Saved: Laptop, 14 inch"
          className="absolute end-2 top-2"
          onPressedChange={onSave}
          pressed={saved}
          variant="outline"
        />
      }
    >
      <BookmarkIcon
        aria-hidden="true"
        className={saved ? 'fill-primary text-primary opacity-100' : undefined}
      />
    </TooltipTrigger>
    <TooltipPopup>Saved</TooltipPopup>
  </Tooltip>
);

const SavedBy = ({ saved }: { saved: boolean }) => (
  <div className="mt-4 flex h-11 items-center gap-2.5 border-t px-3 @max-2xs:h-13">
    <AvatarGroup
      aria-hidden="true"
      className="*:text-[.625rem] [--avatar-overlap:--spacing(1)] [--avatar-size:--spacing(6)]"
    >
      {(saved ? [fergal, me] : [fergal]).map(({ initials, color }) => (
        <Avatar key={initials}>
          <AvatarFallback className={color}>{initials}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
    <p aria-live="polite" className="text-muted-foreground text-sm">
      {saved ? 'Saved by Fergal Coffey and you' : 'Saved by Fergal Coffey'}
    </p>
  </div>
);

export function Toggle15() {
  const [saved, setSaved] = useState(true);

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Offers</FrameTitle>
        <p className="flex items-center gap-1.5 text-muted-foreground text-sm tabular-nums">
          <BookmarkIcon aria-hidden="true" className="size-3.5" />
          {otherOffersSaved + (saved ? 1 : 0)} saved
        </p>
      </FrameHeader>
      <FramePanel className="p-1">
        <div className="relative grid h-37 place-items-center rounded-lg bg-muted">
          <LaptopDrawing />
          <SaveToggle onSave={setSaved} saved={saved} />
        </div>
        <div className="flex items-start justify-between gap-3 px-3 pt-3 text-sm leading-5">
          <div>
            <p className="font-medium">Laptop, 14 inch</p>
            <p className="text-muted-foreground text-xs leading-4">LT-140</p>
          </div>
          <p className="font-semibold tabular-nums">€1,140</p>
        </div>
        <SavedBy saved={saved} />
      </FramePanel>
    </Frame>
  );
}
