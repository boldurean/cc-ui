'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { toastManager } from '@/registry/default/ui/toast';

const total = 24;
const perStep = 4;
const toastId = 'printing-labels';

// Each bar code is one thick line with gaps.
const boxes = [
  { name: 'Box 1041', content: '40 patch cables', gaps: '2 1 1 2 3 1 1 1 2 2' },
  { name: 'Box 1042', content: '24 fiber cables', gaps: '1 1 3 1 2 2 1 1 1 2' },
  { name: 'Box 1043', content: '16 power cable sets', gaps: '1 2 2 1 1 1 3 2 1 1' },
];

const showEnd = (words: { type: string; title: string; description: string }) =>
  toastManager.add({ ...words, id: toastId, actionProps: undefined, data: undefined });

// An update nods by default. A count that goes on step by step stays still.
const printingToast = (count: number, onStop: () => void) => ({
  type: 'loading',
  title: 'Printing labels',
  description: `${count} of ${total}, printer 2 in Dublin`,
  data: { rootProps: { style: { animation: 'none' } } },
  actionProps: {
    children: 'Stop',
    onClick: () => {
      onStop();
      showEnd({
        type: 'info',
        title: `Stopped at ${count} of ${total}`,
        description: `${total - count} labels are left`,
      });
    },
  },
});

const showCount = (count: number, onStop: () => void) =>
  count < total
    ? toastManager.update(toastId, printingToast(count, onStop))
    : showEnd({
        type: 'success',
        title: `${total} labels printed`,
        description: 'They are at printer 2 in Dublin',
      });

const usePrinter = () => {
  const [printed, setPrinted] = useState(0);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    if (!printing) return undefined;

    const timer = setTimeout(() => {
      const count = printed + perStep;
      setPrinted(count);
      setPrinting(count < total);
      showCount(count, () => setPrinting(false));
    }, 800);

    return () => clearTimeout(timer);
  }, [printing, printed]);

  useEffect(() => () => toastManager.close(toastId), []);

  const print = () => {
    const count = printed === total ? 0 : printed;
    setPrinted(count);
    setPrinting(true);
    toastManager.add({ id: toastId, ...printingToast(count, () => setPrinting(false)) });
  };

  return { printed, printing, print };
};

const BoxLabel = ({ name, content, gaps }: (typeof boxes)[number]) => (
  <li className="flex min-w-0 flex-col gap-2 rounded-lg border bg-background p-3 text-xs leading-4 @max-sm:last:hidden">
    <div>
      <p className="font-medium">{name}</p>
      <p className="truncate text-muted-foreground">{content}</p>
    </div>
    <svg
      aria-hidden="true"
      className="h-7 w-full fill-none stroke-foreground"
      preserveAspectRatio="none"
      viewBox="0 0 100 28"
    >
      <path d="M0 14h100" strokeDasharray={gaps} strokeWidth="28" />
    </svg>
  </li>
);

export function Toast16() {
  const { printed, printing, print } = usePrinter();
  const left = total - printed;

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Boxes for Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">{total} boxes</p>
      </FrameHeader>
      <FramePanel className="p-3">
        <ul className="grid grid-cols-3 gap-3 @max-sm:grid-cols-2">
          {boxes.map((box) => (
            <BoxLabel key={box.name} {...box} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">Printer 2</p>
        <Button loading={printing} onClick={print}>
          {printing || printed === 0 || left === 0
            ? `Print ${total} labels`
            : `Print the other ${left}`}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
