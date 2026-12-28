'use client';

import { BellIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { TimeField } from '@/registry/default/ui/time-field';

const now = '16:15';
const choices = [
  { name: 'In one hour', when: '17:15' },
  { name: 'This evening', when: '19:00' },
  { name: 'Tomorrow morning', when: 'Wed, 08:00' },
];

export function TimeField19() {
  const [isOpen, setIsOpen] = useState(false);
  const [own, setOwn] = useState<string | null>('16:45');
  const [reminder, setReminder] = useState<string>();
  const remind = (when: string) => {
    setReminder(when);
    setIsOpen(false);
  };

  return (
    <div className="flex w-full max-w-82 flex-col items-center gap-3">
      <Popover onOpenChange={setIsOpen} open={isOpen}>
        <PopoverTrigger render={<Button variant="outline" />}>
          <BellIcon aria-hidden="true" />
          Remind me later
        </PopoverTrigger>
        <PopoverPopup className="w-78">
          <div className="-m-3 flex flex-col">
            {choices.map(({ name, when }) => (
              <Button
                className="w-full font-normal *:w-full"
                key={name}
                onClick={() => remind(when)}
                size="sm"
                variant="ghost"
              >
                <span className="flex-1 text-start">{name}</span>
                <span className="text-muted-foreground text-xs">{when}</span>
              </Button>
            ))}
            <div className="mt-1 flex items-start gap-2 border-t px-2 pt-2 pb-1">
              <span className="flex-1 text-sm leading-8" id="remind-at">
                Today at
              </span>
              <TimeField
                aria-labelledby="remind-at"
                className="w-26"
                locale="en-GB"
                min={now}
                onValueChange={setOwn}
                value={own}
              />
              <Button disabled={own === null} onClick={() => own && remind(own)}>
                Remind
              </Button>
            </div>
          </div>
        </PopoverPopup>
      </Popover>
      <p aria-live="polite" className="min-h-5 text-muted-foreground text-sm">
        {reminder && `You hear from us at ${reminder}`}
      </p>
    </div>
  );
}
