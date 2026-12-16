'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Spinner } from '@/registry/default/ui/spinner';
import { Textarea } from '@/registry/default/ui/textarea';

const saveTime = 1200;

const firstSaved = `Rack B4: both servers are in and run.

Firewall: the old one is out. The new one waits for power, because one power cable set is missing.

Still to do
– bring 1 power cable set, PW-112`;

const firstText = `${firstSaved}
– label the patch cables on the switch`;

const SaveState = ({ isSaving }: { isSaving: boolean }) => (
  <p aria-live="polite" className="flex shrink-0 items-center gap-2 text-muted-foreground text-sm">
    {isSaving ? (
      <Spinner aria-hidden="true" />
    ) : (
      <CheckIcon aria-hidden="true" className="size-4" />
    )}
    {isSaving ? 'Saving' : 'Saved'}
  </p>
);

const noteFor = (saved: string, isFinished: boolean) => {
  if (isFinished) return 'Visit finished';
  return saved === firstSaved ? 'Last saved 14:02' : 'Last saved just now';
};

export function Textarea17() {
  const [text, setText] = useState(firstText);
  const [saved, setSaved] = useState(firstSaved);
  const [isFinished, setIsFinished] = useState(false);
  const isSaving = text !== saved;

  // Every letter starts the wait again, so a save goes out once people pause.
  useEffect(() => {
    if (!isSaving) return undefined;
    const save = window.setTimeout(() => setSaved(text), saveTime);
    return () => window.clearTimeout(save);
  }, [isSaving, text]);

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle id="visit-notes">Visit to Cork</FrameTitle>
        <SaveState isSaving={isSaving} />
      </FrameHeader>
      {/* The panel is the box of the textarea, so the focus ring goes around the panel. */}
      <FramePanel className="p-0 ring-ring/24 transition-shadow has-focus-visible:border-ring has-focus-visible:ring-[3px] has-[[readonly]]:not-has-focus-visible:border-transparent has-[[readonly]]:bg-transparent has-[[readonly]]:shadow-none has-[[readonly]]:before:hidden">
        <Textarea
          aria-labelledby="visit-notes"
          className="grid rounded-[inherit] text-base sm:text-sm *:[textarea]:resize-none *:[textarea]:p-4"
          onChange={(event) => setText(event.target.value)}
          readOnly={isFinished}
          rows={9}
          unstyled
          value={text}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {noteFor(saved, isFinished)}
        </p>
        <Button onClick={() => setIsFinished(!isFinished)} variant="outline">
          {isFinished ? 'Open again' : 'Finish visit'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
