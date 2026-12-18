'use client';

import { CircleHelpIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const fields = [
  {
    label: 'Name of the server',
    value: 'srv-dub-a4-03',
    help: 'Start with srv, then the site, the rack and a number. People find it by this name later.',
  },
  {
    label: 'Network',
    value: '24',
    help: 'Servers in Dublin are in network 24, the ones in Leeds in network 36. Ask the network team for any other.',
  },
  {
    label: 'Owner',
    value: 'Michael Lever',
    help: 'The person we call at night when the server stops. One name, not a team.',
  },
];

export function Resizable20() {
  const help = useResizablePanel({
    collapsedSize: 0,
    defaultCollapsed: true,
    defaultSize: 240,
    maxSize: 340,
    minSize: 190,
  });
  const [label, setLabel] = useState('Network');
  const answer = fields.find((field) => field.label === label)?.help;

  const ask = (next: string) => {
    setLabel(next);
    if (help.isCollapsed) help.toggle();
  };

  return (
    <ResizablePanelGroup className="@lg/resizable:h-78">
      <ResizablePanel className="gap-4 p-5" minSize={260}>
        {fields.map((field) => (
          <Field key={field.label}>
            <div className="flex w-full items-center justify-between">
              <FieldLabel>{field.label}</FieldLabel>
              <Button
                aria-controls={help.id}
                aria-label={`Help for ${field.label.toLowerCase()}`}
                className="-my-1"
                onClick={() => ask(field.label)}
                size="icon-sm"
                variant="ghost"
              >
                <CircleHelpIcon />
              </Button>
            </div>
            <Input defaultValue={field.value} />
          </Field>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the help" panel={help} />
      <ResizablePanel className="p-5" panel={help}>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm">{label}</h3>
          <Button
            aria-label="Close the help"
            className="-me-2 -mt-1.5"
            onClick={help.toggle}
            size="icon-sm"
            variant="ghost"
          >
            <XIcon />
          </Button>
        </div>
        <p aria-live="polite" className="mt-1 text-sm leading-6">
          {answer}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
