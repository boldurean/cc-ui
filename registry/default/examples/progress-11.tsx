'use client';

import { DownloadIcon, PlayIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const ready = [
  { name: 'Orders, November', who: 'Vasilii Boldurean', when: '9:12', size: '1.2 MB' },
  { name: 'Visits, week 50', who: 'Tim Collins', when: 'Yesterday', size: '640 KB' },
  { name: 'Support contracts', who: 'Fergal Coffey', when: '11 December', size: '48 KB' },
];

const FileCell = ({ name, who, when }: { name: string; who: string; when: string }) => (
  <TableCell>
    <p className="font-medium leading-5">{name}</p>
    <p className="text-muted-foreground text-xs leading-4">
      {who}
      <span className="@max-sm:hidden"> · {when}</span>
    </p>
  </TableCell>
);

const RunningRow = () => {
  const [running, setRunning] = useState(true);

  return (
    <TableRow>
      <FileCell name="Stock, all sites" when="Just now" who="Vasilii Boldurean" />
      <TableCell aria-live="polite" className="ps-0 text-right">
        {running ? (
          <Progress
            aria-label="Export of Stock, all sites"
            className="flex-row items-center justify-end gap-4 @max-sm:gap-2"
            value={45}
          >
            <ProgressTrack className="w-34 @max-md:w-28 @max-sm:w-8">
              <ProgressIndicator />
            </ProgressTrack>
            <ProgressValue className="font-medium" />
          </Progress>
        ) : (
          <span className="text-muted-foreground">Stopped</span>
        )}
      </TableCell>
      <TableCell className="ps-0 pe-2.5!">
        <Button
          aria-label={running ? 'Stop Stock, all sites' : 'Go on with Stock, all sites'}
          onClick={() => setRunning(!running)}
          size="icon-sm"
          variant="ghost"
        >
          {running ? <XIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
        </Button>
      </TableCell>
    </TableRow>
  );
};

export function Progress11() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
        <FrameTitle>Exports</FrameTitle>
        <Button size="sm" variant="outline">
          New export
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Exports">
          <TableHeader>
            <TableRow>
              <TableHead>File</TableHead>
              <TableHead className="text-right">Size</TableHead>
              <TableHead className="w-px ps-0">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <RunningRow />
            {ready.map(({ name, who, when, size }) => (
              <TableRow key={name}>
                <FileCell name={name} when={when} who={who} />
                <TableCell className="ps-0 text-right text-muted-foreground">{size}</TableCell>
                <TableCell className="ps-0 pe-2.5!">
                  <Button aria-label={`Download ${name}`} size="icon-sm" variant="ghost">
                    <DownloadIcon aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
