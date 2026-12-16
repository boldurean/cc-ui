'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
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

const rules = [
  {
    title: 'Before you go in',
    texts: ['Sign in at the desk and take a badge. Leave food, drinks and bags in the lockers.'],
  },
  {
    title: 'In the hall',
    texts: [
      'Keep the rack doors closed. The cold air has to go through the racks, not around them.',
      'Touch only the rack on your ticket, and ask the site lead before you pull a cable.',
    ],
  },
  {
    title: 'If something goes wrong',
    texts: [
      'When you see smoke, press the red button at the door, go out the same way and call the service desk.',
    ],
  },
  {
    title: 'When you leave',
    texts: [
      'Count your tools, close the rack and take every empty box with you. Give the badge back at the desk.',
    ],
  },
];

const Rules = () => (
  <ul className="flex flex-col gap-5 text-sm leading-5">
    {rules.map(({ title, texts }) => (
      <li className="flex flex-col gap-1" key={title}>
        <p className="font-semibold">{title}</p>
        <div className="flex flex-col gap-2 text-muted-foreground">
          {texts.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </li>
    ))}
  </ul>
);

export function Dialog28() {
  const [read, setRead] = useState(false);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        {read ? (
          <>
            <CheckIcon aria-hidden="true" className="text-success-foreground" />
            Rules read
          </>
        ) : (
          'Read the rules'
        )}
      </DialogTrigger>
      {/* Lower than most screens, so the text scrolls and both buttons stay in reach. */}
      <DialogPopup className="sm:max-h-[min(100%,28rem)] sm:max-w-96" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Rules for Hall 1</DialogTitle>
          <DialogDescription>They count for every visit.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <Rules />
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Not now</DialogClose>
          <DialogClose onClick={() => setRead(true)} render={<Button />}>
            I have read them
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
