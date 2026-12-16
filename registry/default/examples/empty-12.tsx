import { BellIcon, ChevronDownIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const EmptyTray = () => (
  <svg aria-hidden="true" className="h-15 w-18" fill="none" viewBox="0 0 72 60">
    <rect
      className="stroke-foreground/28"
      height="23"
      rx="5"
      strokeDasharray="3 3"
      width="29"
      x="21.5"
      y="1.5"
    />
    <path
      className="fill-muted stroke-foreground/20"
      d="M4.5 32.5H21.5C23.5 39.5 28 42.5 36 42.5S48.5 39.5 50.5 32.5H67.5V51.5A7 7 0 0 1 60.5 58.5H11.5A7 7 0 0 1 4.5 51.5Z"
      strokeLinejoin="round"
    />
  </svg>
);

const AnsweredToday = () => (
  <div className="flex flex-col gap-2 border-t px-4 pt-2.5 pb-3">
    <p className="font-medium text-muted-foreground text-xs" id="answered-today">
      Answered today
    </p>
    <ul aria-labelledby="answered-today">
      <li className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className="bg-iris-500/12 text-[.625rem] text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
            ML
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">
            <span className="sr-only">Michael Lever, </span>12 docking stations, floor 2
          </p>
          <p className="text-muted-foreground text-xs leading-4">You said yes</p>
        </div>
        <p className="text-muted-foreground text-xs tabular-nums">11:20</p>
      </li>
    </ul>
  </div>
);

export function Empty12() {
  return (
    // The height is kept, so the bell stays in its place when the panel closes.
    <Collapsible className="flex min-h-88 w-full max-w-82 flex-col gap-1.5" defaultOpen>
      <CollapsibleTrigger
        className="group self-end"
        render={<Button aria-label="Requests" variant="secondary" />}
      >
        <BellIcon aria-hidden="true" />
        <ChevronDownIcon
          aria-hidden="true"
          className="transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="rounded-xl border bg-popover text-popover-foreground">
          <Empty className="gap-4 py-10 md:py-10">
            <EmptyMedia className="mb-0">
              <EmptyTray />
            </EmptyMedia>
            <EmptyHeader>
              <EmptyTitle className="font-semibold text-base">No requests left</EmptyTitle>
              <EmptyDescription>When someone needs your yes or no, it lands here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
          <AnsweredToday />
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
