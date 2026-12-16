import { ChevronDownIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const people = {
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
};

type Step = { what: string; person: keyof typeof people; time: string };

// Newest first. The last word stays in view, the way there folds away.
const lastStep: Step = { what: 'Closed', person: 'anthony', time: '9:40' };
const earlierSteps: Step[] = [
  { what: 'Disk swapped', person: 'tim', time: '9:20' },
  { what: 'At the rack', person: 'tim', time: '8:50' },
  { what: 'Ticket opened', person: 'michael', time: '8:05' },
];

const StepLine = ({ step, children }: { step: Step; children?: ReactNode }) => {
  const { name, initials, color } = people[step.person];

  return (
    <div className="flex items-center gap-3 text-sm leading-5">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className={`font-semibold text-[.5625rem] ${color}`}>
          {initials}
        </AvatarFallback>
      </Avatar>
      <p className="flex min-w-0 flex-1 flex-wrap gap-x-2">
        <span className="font-medium">{step.what}</span>
        <span className="text-muted-foreground">{name}</span>
      </p>
      {children}
      <span className="w-9 text-end text-muted-foreground tabular-nums">{step.time}</span>
    </div>
  );
};

const EarlierSteps = () => (
  <Collapsible className="border-t" defaultOpen>
    <CollapsibleTrigger className="group flex h-10 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-start font-medium text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11">
      <span className="flex w-6 justify-center">
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
        />
      </span>
      <span>
        <span className="group-data-panel-open:hidden">Show</span>
        <span className="hidden group-data-panel-open:inline">Hide</span> {earlierSteps.length}{' '}
        earlier steps
      </span>
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <ul className="flex flex-col gap-3 px-4 pt-1 pb-3.5">
        {earlierSteps.map((step) => (
          <li key={step.time}>
            <StepLine step={step} />
          </li>
        ))}
      </ul>
    </CollapsiblePanel>
  </Collapsible>
);

export function Collapsible13() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Red light in rack B4</FrameTitle>
        <p className="text-muted-foreground text-sm">T-2041</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="px-4 py-3">
          <StepLine step={lastStep}>
            <Badge className="@max-xs:hidden" variant="success">
              Fixed
            </Badge>
          </StepLine>
        </div>
        <EarlierSteps />
      </FramePanel>
    </Frame>
  );
}
