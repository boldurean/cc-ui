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
import { Textarea } from '@/registry/default/ui/textarea';

const people = [
  { name: 'Anton', device: 'laptop', day: 'Thursday', desk: 'desk 14' },
  { name: 'Fergal', device: 'docking station', day: 'Friday', desk: 'desk 3' },
  { name: 'Michael', device: 'second screen', day: 'Monday', desk: 'desk 21' },
];

type Person = Record<string, string>;

const firstText = `Hello {name},

your new {device} comes on {day}. We bring it to {desk} before noon.

Please be there for ten minutes, so we can set it up together.`;

const fillIn = (text: string, person: Person) =>
  text.replace(/\{(\w+)\}/g, (blank, key: string) => person[key] ?? blank);

export function Resizable12() {
  const editor = useResizablePanel({ minSize: 220 });
  const [text, setText] = useState(firstText);
  const [index, setIndex] = useState(0);
  const person = people.at(index) ?? {};

  return (
    <ResizablePanelGroup className="@lg/resizable:h-80">
      <ResizablePanel panel={editor}>
        <h3 className="flex h-12 shrink-0 items-center px-5 font-semibold text-sm">Message</h3>
        <Textarea
          aria-label="Message"
          className="min-h-0 flex-1 *:h-full *:resize-none *:px-5 *:pt-1 *:pb-5 *:text-base *:leading-6 sm:*:text-sm"
          onChange={({ target }) => setText(target.value)}
          unstyled
          value={text}
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the message" panel={editor} />
      <ResizablePanel minSize={240}>
        <div className="flex h-12 shrink-0 items-center gap-1 px-2.5">
          {people.map(({ name }, place) => (
            <Button
              aria-pressed={place === index}
              className="font-normal text-muted-foreground aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-foreground"
              key={name}
              onClick={() => setIndex(place)}
              size="sm"
              variant="ghost"
            >
              {name}
            </Button>
          ))}
        </div>
        <ScrollArea className="flex-1">
          <p className="whitespace-pre-wrap px-5 pt-1 pb-5 text-base leading-6 sm:text-sm">
            {fillIn(text, person)}
          </p>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
