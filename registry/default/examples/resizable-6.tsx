'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const chapters = [
  {
    title: 'Before you start',
    text: [
      'A restore brings back files as they were on one day. Everything that changed after that day is lost, so ask the people who work with the files first.',
      'You need the name of the server, the folder, and the day.',
    ],
  },
  {
    title: 'Find the backup',
    text: [
      'Open the server and press Backups. The newest one is on top. A green tick means that it was read once more after it was written.',
      'No tick? Take the one before it. It is a day older, and it works.',
    ],
  },
  {
    title: 'Bring back one folder',
    text: [
      'Pick the folder, and bring it back next to the old one, not over it. The new folder gets the day in its name.',
      'Ask the people to look at it. When all is there, delete the old folder.',
    ],
  },
  {
    title: 'Bring back a whole server',
    text: [
      'Do this with a second person. Take the server out of the network, so nobody writes to it.',
      'A server with 2 TB takes about four hours. Write into the ticket when you started, and when it will be back.',
    ],
  },
  {
    title: 'After the restore',
    text: [
      'Put the server back into the network and sign in once. Open three files that people use every day.',
      'Then close the ticket, and say which day the files are from.',
    ],
  },
];

export function Resizable6() {
  const list = useResizablePanel({ defaultSize: 220, maxSize: 300, minSize: 160 });
  const [title, setTitle] = useState('Find the backup');
  const chapter = chapters.find((one) => one.title === title);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-72">
      <ResizablePanel className="p-1.5" panel={list}>
        <h3 className="px-3 pt-2 pb-1.5 font-semibold text-sm">Restore a backup</h3>
        <ol className="flex flex-col gap-0.5">
          {chapters.map((one) => (
            <li className="flex min-w-0" key={one.title}>
              <Button
                aria-current={one.title === title ? 'page' : undefined}
                className="min-w-0 flex-1 justify-start font-normal aria-[current=page]:bg-accent aria-[current=page]:font-medium"
                onClick={() => setTitle(one.title)}
                variant="ghost"
              >
                <span className="truncate">{one.title}</span>
              </Button>
            </li>
          ))}
        </ol>
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the chapter list" panel={list} />
      <ResizablePanel minSize={260}>
        <ScrollArea className="flex-1" key={title}>
          <article className="flex max-w-prose flex-col gap-3 p-6">
            <h4 className="font-semibold text-lg">{title}</h4>
            {chapter?.text.map((part) => (
              <p className="text-base leading-7 sm:text-[0.9375rem]" key={part}>
                {part}
              </p>
            ))}
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
