'use client';

import { DownloadIcon, PrinterIcon, ZoomInIcon, ZoomOutIcon } from 'lucide-react';
import { type ComponentProps, type KeyboardEvent, type ReactNode, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { FramePanel } from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const limits = { step: 20, min: 40, max: 140 };
const keySteps: Record<string, number | undefined> = {
  '+': limits.step,
  '=': limits.step,
  '-': -limits.step,
};

const racks = [17, 54].flatMap((y) => [16, 32, 48, 64, 80, 96].map((x) => ({ x, y })));
const pickedRack = { x: 48, y: 17 };

const Plan = ({ zoom }: { zoom: number }) => (
  <svg
    aria-label="Plan of the server room, two rows of six racks, one is picked"
    className="shrink-0 fill-background stroke-[1.5] stroke-foreground/72 transition-[width] motion-reduce:transition-none"
    role="img"
    style={{ width: zoom * 2 }}
    viewBox="0 0 160 91"
  >
    <path className="fill-muted" d="M156 34V4H4v83h152V56" strokeLinejoin="round" />
    <path className="fill-none stroke-foreground/32" d="M156 56h-20A22 22 0 0 1 156 34" />
    {racks.map(({ x, y }) => (
      <rect
        className={x === pickedRack.x && y === pickedRack.y ? 'fill-foreground/16' : undefined}
        height="20"
        key={`${x}-${y}`}
        rx="1.5"
        width="16"
        x={x}
        y={y}
      />
    ))}
  </svg>
);

const Tool = ({
  children,
  hint,
  label,
  ...props
}: ComponentProps<typeof ToolbarButton> & { hint?: ReactNode; label: string }) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton
          aria-label={label}
          render={<Button size="icon" variant="ghost" />}
          {...props}
        />
      }
    >
      {children}
    </TooltipTrigger>
    <TooltipPopup sideOffset={8}>
      <span className="flex items-center gap-1.5">
        {label}
        {hint}
      </span>
    </TooltipPopup>
  </Tooltip>
);

const KeyHint = ({ children }: { children: ReactNode }) => (
  <Kbd className="-me-1 h-4 min-w-4">{children}</Kbd>
);

export function Tooltip8() {
  const [zoom, setZoom] = useState(80);
  const zoomBy = (step: number) =>
    setZoom((current) => Math.min(limits.max, Math.max(limits.min, current + step)));

  // With Ctrl or Command these keys belong to the browser.
  const zoomByKey = ({ ctrlKey, key, metaKey }: KeyboardEvent) =>
    zoomBy(ctrlKey || metaKey ? 0 : (keySteps[key] ?? 0));

  return (
    <FramePanel className="flex w-full max-w-82 flex-col items-center gap-4 overflow-hidden p-4">
      <div className="flex h-41 items-center">
        <Plan zoom={zoom} />
      </div>
      <TooltipProvider>
        <Toolbar aria-label="Plan" className="items-center gap-0.5" onKeyDown={zoomByKey}>
          <Tool
            aria-keyshortcuts="-"
            disabled={zoom === limits.min}
            hint={<KeyHint>−</KeyHint>}
            label="Zoom out"
            onClick={() => zoomBy(-limits.step)}
          >
            <ZoomOutIcon aria-hidden="true" />
          </Tool>
          <p aria-live="polite" className="w-11 text-center font-medium text-sm tabular-nums">
            {zoom}%
          </p>
          <Tool
            aria-keyshortcuts="Plus"
            disabled={zoom === limits.max}
            hint={<KeyHint>+</KeyHint>}
            label="Zoom in"
            onClick={() => zoomBy(limits.step)}
          >
            <ZoomInIcon aria-hidden="true" />
          </Tool>
          <ToolbarSeparator className="mx-1" />
          <Tool label="Print">
            <PrinterIcon aria-hidden="true" />
          </Tool>
          <Tool label="Download">
            <DownloadIcon aria-hidden="true" />
          </Tool>
        </Toolbar>
      </TooltipProvider>
    </FramePanel>
  );
}
