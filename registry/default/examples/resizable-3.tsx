'use client';

import { PanelLeftIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const pages = [
  {
    title: 'Order a laptop',
    text: 'Pick a laptop, say who it is for, and send the order. It is on the desk after three working days.',
  },
  {
    title: 'Move to another desk',
    text: 'Tell us the new desk two days before. We bring the screen and the dock, you bring the laptop.',
  },
  {
    title: 'Lost your badge',
    text: 'Call the front desk first, so nobody else can use it. A new badge takes five minutes.',
  },
  {
    title: 'Work from home',
    text: 'Switch on the VPN before you open your mail. It asks for a code from your phone once a day.',
  },
];

export function Resizable3() {
  const list = useResizablePanel({
    collapsedSize: 0,
    defaultSize: 200,
    maxSize: 280,
    minSize: 160,
  });
  const [title, setTitle] = useState('Order a laptop');
  const page = pages.find((one) => one.title === title);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-60">
      <ResizablePanel className="gap-0.5 p-1.5" panel={list}>
        {pages.map((one) => (
          <Button
            aria-current={one.title === title ? 'page' : undefined}
            className="justify-start font-normal aria-[current=page]:bg-accent aria-[current=page]:font-medium"
            key={one.title}
            onClick={() => setTitle(one.title)}
            variant="ghost"
          >
            {one.title}
          </Button>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the page list" panel={list} />
      <ResizablePanel minSize={240}>
        <div className="flex h-11 shrink-0 items-center gap-2 border-b px-2">
          <Button
            aria-controls={list.id}
            aria-expanded={!list.isCollapsed}
            aria-label={list.isCollapsed ? 'Show the page list' : 'Hide the page list'}
            onClick={list.toggle}
            size="icon-sm"
            variant="ghost"
          >
            <PanelLeftIcon />
          </Button>
          <h3 className="font-semibold text-sm">{page?.title}</h3>
        </div>
        <p className="max-w-prose p-5 text-sm">{page?.text}</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
