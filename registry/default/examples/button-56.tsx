'use client';

import { ArchiveIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from 'lucide-react';
import { type ReactElement, type ReactNode, useEffect, useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const copiedMs = 2000;
const units = 42;

const racks = [
  { id: 'B2', used: 31 },
  { id: 'B3', used: 38 },
  { id: 'B4', used: 28 },
];

type Rack = (typeof racks)[number];
type State = 'archived' | 'back';

type IconActionProps = {
  name: string;
  button: ReactElement;
  closeOnClick?: boolean;
  children: ReactNode;
};

const IconAction = ({ name, button, closeOnClick = true, children }: IconActionProps) => (
  <Tooltip>
    <TooltipTrigger closeOnClick={closeOnClick} render={button}>
      {children}
    </TooltipTrigger>
    <TooltipPopup>{name}</TooltipPopup>
  </Tooltip>
);

type RackActionsProps = {
  id: string;
  isCopied: boolean;
  isBack: boolean;
  onCopy: () => void;
  onArchive: () => void;
};

// Open leads to another page, so it is a link with the look of the two buttons next to it.
const RackActions = ({ id, isCopied, isBack, onCopy, onArchive }: RackActionsProps) => (
  <div className="flex shrink-0 gap-1 @max-xs:gap-0">
    <IconAction
      button={
        <a
          aria-label={`Open rack ${id}`}
          className={buttonVariants({ size: 'icon-sm', variant: 'ghost' })}
          href={`#rack-${id.toLowerCase()}`}
        />
      }
      name="Open"
    >
      <ArrowUpRightIcon aria-hidden="true" />
    </IconAction>
    <IconAction
      button={
        <Button
          aria-label={`Copy the name of rack ${id}`}
          onClick={onCopy}
          size="icon-sm"
          variant="ghost"
        />
      }
      closeOnClick={false}
      name={isCopied ? 'Copied' : 'Copy the name'}
    >
      {isCopied ? (
        <CheckIcon aria-hidden="true" className="text-success-foreground" />
      ) : (
        <CopyIcon aria-hidden="true" />
      )}
    </IconAction>
    <IconAction
      button={
        <Button
          aria-label={`Archive rack ${id}`}
          autoFocus={isBack}
          onClick={onArchive}
          size="icon-sm"
          variant="ghost"
        />
      }
      name="Archive"
    >
      <ArchiveIcon aria-hidden="true" />
    </IconAction>
  </div>
);

const Space = ({ rack: { id, used } }: { rack: Rack }) => (
  <>
    <Meter
      aria-label={`Space used in rack ${id}`}
      className="w-50 shrink-0 @max-lg:w-24 @max-md:hidden"
      getAriaValueText={() => `${used} of ${units}U`}
      max={units}
      value={used}
    >
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
    <p className="w-17 shrink-0 text-right text-muted-foreground text-sm tabular-nums @max-xs:hidden">
      {units - used}U free
    </p>
  </>
);

type RackRowProps = { rack: Rack; isArchived: boolean; onUndo: () => void; children: ReactNode };

const RackRow = ({ rack, isArchived, onUndo, children }: RackRowProps) => (
  <li className="flex h-18 items-center gap-4 border-t ps-4 pe-2.5 first:border-t-0 @max-sm:gap-2">
    <div className="min-w-0 flex-1">
      <p className={`font-medium text-sm leading-5 ${isArchived ? 'text-muted-foreground' : ''}`}>
        Rack {rack.id}
      </p>
      <p className="text-muted-foreground text-xs tabular-nums leading-4">
        {isArchived ? 'Archived' : `${rack.used} of ${units}U used`}
      </p>
    </div>
    {isArchived ? (
      <Button
        aria-label={`Undo, bring rack ${rack.id} back`}
        autoFocus
        onClick={onUndo}
        size="sm"
        variant="outline"
      >
        Undo
      </Button>
    ) : (
      <>
        <Space rack={rack} />
        {children}
      </>
    )}
  </li>
);

const useCopied = () => {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (copied === null) return undefined;
    const timer = window.setTimeout(() => setCopied(null), copiedMs);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async (id: string) => {
    await navigator.clipboard.writeText(`Rack ${id}`);
    setCopied(id);
  };

  return { copied, copy };
};

export function Button56() {
  const [states, setStates] = useState<Partial<Record<string, State>>>({});
  const { copied, copy } = useCopied();
  const mark = (id: string, state: State) => setStates({ ...states, [id]: state });

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle>Racks in Hall 2</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <TooltipProvider>
          <ul aria-label="Racks in Hall 2">
            {racks.map((rack) => (
              <RackRow
                isArchived={states[rack.id] === 'archived'}
                key={rack.id}
                onUndo={() => mark(rack.id, 'back')}
                rack={rack}
              >
                <RackActions
                  id={rack.id}
                  isBack={states[rack.id] === 'back'}
                  isCopied={copied === rack.id}
                  onCopy={() => copy(rack.id)}
                  onArchive={() => mark(rack.id, 'archived')}
                />
              </RackRow>
            ))}
          </ul>
        </TooltipProvider>
      </FramePanel>
      <output className="sr-only">{copied === null ? '' : `Rack ${copied} copied`}</output>
    </Frame>
  );
}
