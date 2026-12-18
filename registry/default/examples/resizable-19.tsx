'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  type PanelPlace,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const firstSize = 220;

const notes = [
  { title: 'Friday', text: 'Fergal Coffey takes the calls until Monday.' },
  { title: 'Thursday', text: 'New rails for rack A4 are in hall 1, next to the door.' },
  { title: 'Wednesday', text: 'The second cooler in room 2 is loud again. A new fan is ordered.' },
];

type NotesProps = { place?: PanelPlace; onSettled: (place: PanelPlace) => void };

const Notes = ({ place, onSettled }: NotesProps) => {
  const list = useResizablePanel({
    defaultSize: firstSize,
    maxSize: 320,
    minSize: 130,
    onSettled,
    savedPlace: place,
  });
  const [title, setTitle] = useState('Friday');

  return (
    <ResizablePanelGroup className="@lg/resizable:h-44">
      <ResizablePanel className="gap-0.5 p-1.5" panel={list}>
        {notes.map((note) => (
          <Button
            aria-current={note.title === title ? 'true' : undefined}
            className="justify-start font-normal aria-[current=true]:bg-accent aria-[current=true]:font-medium"
            key={note.title}
            onClick={() => setTitle(note.title)}
            variant="ghost"
          >
            {note.title}
          </Button>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the note list" panel={list} />
      <ResizablePanel className="p-5 text-sm" minSize={220}>
        {notes.find((note) => note.title === title)?.text}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export function Resizable19() {
  // In an app this place goes to the server or into a cookie, with the other settings of a person.
  const [place, setPlace] = useState<PanelPlace>();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm">
          Kept width:{' '}
          <span className="tabular-nums">{Math.round(place?.size ?? firstSize)} px</span>
        </p>
        <Button onClick={() => setIsOpen(!isOpen)} variant="outline">
          {isOpen ? 'Close the notes' : 'Open the notes'}
        </Button>
      </div>
      {isOpen ? (
        <Notes onSettled={setPlace} place={place} />
      ) : (
        <p className="flex min-h-44 items-center justify-center rounded-2xl border border-dashed text-muted-foreground text-sm">
          The notes are closed
        </p>
      )}
    </div>
  );
}
