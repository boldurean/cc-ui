'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const answers = [
  {
    name: 'Restart it first',
    text: [
      'Please turn the laptop off, wait 10 seconds and turn it on again. A restart often helps when the battery does not charge.',
      'If nothing changes, just write back.',
    ],
  },
  {
    name: 'Send us a photo',
    text: [
      'Please send us a photo of the bottom of the laptop. We need the number of the battery.',
      'The print is small, so take it from close by.',
    ],
  },
  {
    name: 'Battery is ordered',
    text: [
      'We ordered a new battery. It comes on Wednesday 16 December, and we write again when it is here.',
      'Until then the laptop works with its power supply.',
    ],
  },
  {
    name: 'Visit is booked',
    text: [
      'The new battery is here. Tim Collins comes on Thursday 17 December, 10:00 – 12:00, and swaps it at your desk.',
      'It takes about 20 minutes. Please save your work before. If the time does not suit you, just write back.',
    ],
  },
  {
    name: 'Pick it up at the desk',
    text: [
      'The laptop has its new battery. It waits for you at the service desk, 8:00 – 16:00.',
      'Please bring the loan laptop back when you come.',
    ],
  },
  {
    name: 'Keep it plugged in',
    text: [
      'Please keep the laptop plugged in for now. The battery is worn out, but the laptop is fine.',
      'We look for a new one today and write back.',
    ],
  },
  {
    name: 'Loan laptop is ready',
    text: [
      'A loan laptop is ready for you at the service desk. Your files are there after you sign in.',
      'Please bring yours with you, so we can swap the battery.',
    ],
  },
  {
    name: 'All done, closing',
    text: [
      'The new battery is in and holds a full charge, so we close this ticket.',
      'If something is not right, just write back and we open it again.',
    ],
  },
];

type Answer = (typeof answers)[number];

const Letter = ({ answer: { text } }: { answer: Answer }) => (
  <div>
    <p className="font-semibold text-sm leading-4">T-2051, laptop needs a new battery</p>
    <p className="mt-1 text-muted-foreground text-xs">To Fergal Coffey, Leeds</p>
    {/* As high as the longest answer, so the button keeps its place. */}
    <div aria-live="polite" className="mt-4 flex min-h-53 flex-col gap-3 text-sm/5.5">
      <p>Hello Fergal,</p>
      {text.map((part) => (
        <p key={part}>{part}</p>
      ))}
      <p>Michael Lever, service desk</p>
    </div>
  </div>
);

export function Listbox14() {
  const [picked, setPicked] = useState<string | null>('Visit is booked');
  const answer = answers.find(({ name }) => name === picked);

  return (
    <div className="@container w-full max-w-2xl">
      <div className="flex gap-6 @max-lg:flex-col">
        <div className="w-60 shrink-0 @max-lg:w-full">
          <Listbox activateOnFocus onValueChange={setPicked} value={picked}>
            <ListboxLabel className="flex-col items-start gap-1">
              Ready answers
              <span className="font-normal text-muted-foreground text-xs">Service desk</span>
            </ListboxLabel>
            <ListboxList>
              {answers.map(({ name }) => (
                <ListboxItem key={name} value={name}>
                  {name}
                </ListboxItem>
              ))}
            </ListboxList>
          </Listbox>
        </div>
        {answer !== undefined && (
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
            <Letter answer={answer} />
            <div className="flex items-center justify-between gap-3">
              <p className="text-muted-foreground text-xs">
                You can change the text before you send it.
              </p>
              <Button>Use this answer</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
