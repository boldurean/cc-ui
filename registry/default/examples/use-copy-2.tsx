'use client';

import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { CopyStateIcon } from '@/registry/default/ui/copy-state-icon';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const servers = [
  { name: 'Mail server', serial: 'SN-4471-2096' },
  { name: 'File server', serial: 'SN-4471-2114' },
  { name: 'Backup server', serial: 'SN-4502-0031' },
];

export function UseCopy2() {
  const { copy, state, stateOf } = useCopy();
  const pressed = servers.find(({ serial }) => stateOf(serial) !== 'idle');

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="px-4 py-3">
        <FrameTitle>Servers in rack A4</FrameTitle>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul>
          {servers.map(({ name, serial }) => (
            <li
              className="flex items-center gap-3 border-t py-2 ps-4 pe-2 first:border-t-0"
              key={serial}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-sm leading-5">{name}</span>
                <span className="block text-muted-foreground text-xs leading-4">{serial}</span>
              </span>
              <Button
                aria-label={`Copy the serial number of ${name}`}
                onClick={() => copy(serial)}
                size="icon"
                variant="ghost"
              >
                <CopyStateIcon state={stateOf(serial)} />
              </Button>
            </li>
          ))}
        </ul>
      </FramePanel>
      <output className="sr-only">
        {pressed && `${pressed.serial} is ${state === 'copied' ? 'copied' : 'not copied'}`}
      </output>
    </Frame>
  );
}
