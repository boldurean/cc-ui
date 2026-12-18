'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const backups = [
  {
    server: 'Server 1',
    isDone: true,
    output: [
      '02:00 Start',
      '02:00 214 GB to copy',
      '02:41 All copied',
      '02:44 Read once more, fine',
    ],
  },
  {
    server: 'Server 2',
    isDone: true,
    output: [
      '02:00 Start',
      '02:01 96 GB to copy',
      '02:19 All copied',
      '02:20 Read once more, fine',
    ],
  },
  {
    server: 'Server 7',
    isDone: false,
    output: ['02:00 Start', '02:02 530 GB to copy', '03:17 No space left', '03:17 Stopped at 61%'],
  },
];

export function Resizable15() {
  const output = useResizablePanel({
    collapsedSize: 0,
    defaultCollapsed: true,
    defaultSize: 150,
    maxSize: 210,
    minSize: 100,
  });
  const [server, setServer] = useState('');
  const open = backups.find((backup) => backup.server === server);

  const press = (name: string) => {
    const isShown = name === server && !output.isCollapsed;
    if (isShown || output.isCollapsed) output.toggle();
    setServer(name);
  };

  return (
    <ResizablePanelGroup className="h-80" orientation="vertical">
      <ResizablePanel className="gap-1 px-5 py-4" minSize={120}>
        <h3 className="mb-1 font-semibold">Backups last night</h3>
        {backups.map((backup) => (
          <div className="flex items-center gap-2 text-sm" key={backup.server}>
            {backup.isDone ? (
              <CheckIcon aria-label="Done" className="size-4 text-success-foreground" />
            ) : (
              <XIcon aria-label="Failed" className="size-4 text-destructive-foreground" />
            )}
            <span className="flex-1">{backup.server}</span>
            <Button
              aria-controls={output.id}
              aria-expanded={backup.server === server && !output.isCollapsed}
              aria-label={`Output of ${backup.server}`}
              className="aria-expanded:bg-accent"
              onClick={() => press(backup.server)}
              size="sm"
              variant="ghost"
            >
              Output
            </Button>
          </div>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Height of the output" panel={output} />
      <ResizablePanel panel={output}>
        <div className="flex h-10 shrink-0 items-center justify-between ps-5 pe-1.5">
          <h3 className="font-semibold text-sm">{server}</h3>
          <Button
            aria-label="Close the output"
            onClick={output.toggle}
            size="icon-sm"
            variant="ghost"
          >
            <XIcon />
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <pre className="whitespace-pre-wrap px-5 pb-4 font-mono text-[0.8125rem] leading-6">
            {open?.output.join('\n')}
          </pre>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
