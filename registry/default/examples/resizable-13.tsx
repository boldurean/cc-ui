'use client';

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

type Line = { text: string; change?: 'gone' | 'new' };

const before: Line[] = [
  { text: 'interface 12' },
  { text: 'name office-3' },
  { text: 'network 20', change: 'gone' },
  { text: 'speed auto', change: 'gone' },
  { text: 'power on' },
  { text: '' },
  { text: 'interface 13' },
  { text: 'name printer-3' },
  { text: 'network 30' },
];

const after: Line[] = [
  { text: 'interface 12' },
  { text: 'name office-3' },
  { text: 'network 24', change: 'new' },
  { text: 'speed 1000', change: 'new' },
  { text: 'power on' },
  { text: '' },
  { text: 'interface 13' },
  { text: 'name printer-3' },
  { text: 'network 30' },
];

const looks = {
  gone: { sign: '–', word: 'Gone:', className: 'bg-destructive/8 text-destructive-foreground' },
  new: { sign: '+', word: 'New:', className: 'bg-success/8 text-success-foreground' },
};

const Row = ({ text, change }: Line) => {
  const look = change === undefined ? undefined : looks[change];
  return (
    <li className={`flex h-6 gap-3 px-4 ${look?.className ?? ''}`}>
      <span aria-hidden="true" className="w-2 shrink-0">
        {look?.sign}
      </span>
      {look !== undefined && <span className="sr-only">{look.word}</span>}
      <span className="truncate">{text}</span>
    </li>
  );
};

type FileProps = { title: string; lines: Line[] };

const File = ({ title, lines }: FileProps) => (
  <>
    <h3 className="px-4 pt-4 pb-3 font-semibold text-sm">{title}</h3>
    <ol className="pb-4 font-mono text-[0.8125rem] leading-6">
      {lines.map((line, index) => (
        // Two lines may say the same, and they never change places.
        <Row key={`${index + 1} ${line.text}`} {...line} />
      ))}
    </ol>
  </>
);

export function Resizable13() {
  const old = useResizablePanel({ minSize: 170 });

  return (
    <ResizablePanelGroup>
      <ResizablePanel panel={old}>
        <File lines={before} title="On the switch now" />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the old settings" panel={old} />
      <ResizablePanel minSize={170}>
        <File lines={after} title="After tonight" />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
