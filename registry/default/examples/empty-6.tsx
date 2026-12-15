'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const NoAccess = () => (
  <Empty className="min-h-48 items-start px-4 py-8 text-left md:py-8">
    <EmptyHeader className="items-start text-left">
      <EmptyMedia variant="icon">
        <LockIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">No access to prices</EmptyTitle>
      <EmptyDescription>
        You can see items and stock. Ask Fergal if you need prices too.
      </EmptyDescription>
    </EmptyHeader>
  </Empty>
);

const Decider = ({ note }: { note: string }) => (
  <div className="flex items-center gap-3 border-t px-4 py-3">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
        FC
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">Fergal Coffey</p>
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
        {note}
      </p>
    </div>
  </div>
);

export function Empty6() {
  const [asked, setAsked] = useState(false);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Supplier prices</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <NoAccess />
        <Decider note={asked ? 'Asked just now, answers by email' : 'Decides who sees prices'} />
      </FramePanel>
      <FrameFooter className="px-1 pt-2 pb-1">
        <Button
          className="w-full"
          onClick={() => setAsked(!asked)}
          variant={asked ? 'outline' : 'default'}
        >
          {asked ? 'Take it back' : 'Ask Fergal'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
