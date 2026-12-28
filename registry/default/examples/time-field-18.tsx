'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { TimeField } from '@/registry/default/ui/time-field';

type Time = string | null;

export function TimeField18() {
  const [start, setStart] = useState('10:00');
  const [next, setNext] = useState<Time>('13:30');
  const isFree = (time: string) => time <= '15:00';

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader>
        <FrameTitle>Today</FrameTitle>
      </FrameHeader>
      <FramePanel className="flex items-center gap-3 px-4 py-2.5">
        <Avatar className="size-7">
          <AvatarFallback className="bg-jade-500/12 text-jade-700 text-xs dark:text-jade-300">
            TC
          </AvatarFallback>
        </Avatar>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-medium text-sm">Rack test</span>
          <span className="text-muted-foreground text-xs">Tim Collins</span>
        </span>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                aria-label={`Move the rack test, now at ${start}`}
                className="tabular-nums"
                size="sm"
                variant="outline"
              />
            }
          >
            {start}
          </PopoverTrigger>
          <PopoverPopup align="end" className="w-65">
            <PopoverTitle className="text-sm">Move the rack test</PopoverTitle>
            <Field className="mt-3">
              <FieldLabel>New start</FieldLabel>
              <TimeField
                locale="en-GB"
                max="18:00"
                min="08:00"
                noteFor={(time) => (isFree(time) ? undefined : 'Busy')}
                onValueChange={setNext}
                problemWith={(time) => (isFree(time) ? undefined : 'Tim Collins is busy then')}
                value={next}
              />
              <FieldDescription>Tim Collins is free until 15:00</FieldDescription>
            </Field>
            <div className="mt-4 flex justify-end gap-2">
              <PopoverClose render={<Button variant="ghost" />}>Cancel</PopoverClose>
              <PopoverClose
                disabled={next === null}
                onClick={() => next && setStart(next)}
                render={<Button />}
              >
                Move
              </PopoverClose>
            </div>
          </PopoverPopup>
        </Popover>
      </FramePanel>
    </Frame>
  );
}
