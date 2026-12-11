'use client';

import { useVirtualizer, type Virtualizer } from '@tanstack/react-virtual';
import { type RefObject, useId, useImperativeHandle, useRef, useState } from 'react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxPopup,
  ComboboxPrimitive,
  useComboboxFilteredItems,
} from '@/registry/default/ui/combobox';
import { Label } from '@/registry/default/ui/label';

type Part = { id: string; name: string };

const kinds = [
  'Cable tie',
  'Hex bolt',
  'Wall plug',
  'Hinge',
  'Fuse',
  'Washer',
  'Bracket',
  'Spring',
];

// Ten thousand parts. Only the rows in view are on the page at any time.
const parts: Part[] = Array.from({ length: 10_000 }, (_, position) => ({
  id: `PT-${String(position + 1).padStart(5, '0')}`,
  name: `${kinds.at(position % kinds.length)} ${String(position + 1).padStart(5, '0')}`,
}));

type PartVirtualizer = Virtualizer<HTMLDivElement, Element>;

const VirtualRows = ({
  open,
  virtualizerRef,
}: {
  open: boolean;
  virtualizerRef: RefObject<PartVirtualizer | null>;
}) => {
  const filtered = useComboboxFilteredItems<Part>();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useVirtualizer({
    count: filtered.length,
    enabled: open,
    estimateSize: () => 32,
    getScrollElement: () => scrollRef.current,
    overscan: 20,
    paddingEnd: 4,
    paddingStart: 4,
    scrollPaddingEnd: 4,
    scrollPaddingStart: 4,
  });
  useImperativeHandle(virtualizerRef, () => virtualizer);

  if (filtered.length === 0) return null;

  return (
    <div
      className="h-[min(22.5rem,var(--total-size))] max-h-(--available-height) overflow-auto overscroll-contain"
      ref={scrollRef}
      role="presentation"
      style={{ '--total-size': `${virtualizer.getTotalSize()}px` } as React.CSSProperties}
    >
      <div
        className="relative mx-1"
        role="presentation"
        style={{ height: virtualizer.getTotalSize() }}
      >
        {virtualizer.getVirtualItems().map(({ index, key, size, start }) => (
          <ComboboxItem
            aria-posinset={index + 1}
            aria-setsize={filtered.length}
            className="absolute inset-x-0 top-0"
            data-index={index}
            index={index}
            key={key}
            ref={virtualizer.measureElement}
            style={{ height: size, transform: `translateY(${start}px)` }}
            value={filtered.at(index)}
          >
            {filtered.at(index)?.name}
          </ComboboxItem>
        ))}
      </div>
    </div>
  );
};

export const Combobox22 = () => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const virtualizerRef = useRef<PartVirtualizer | null>(null);

  // Keep the highlighted row in view when the keyboard wraps from the last row to the first.
  const followHighlight = (
    item: Part | undefined,
    { index, reason }: { index: number; reason: string }
  ) => {
    const virtualizer = virtualizerRef.current;
    if (item === undefined || virtualizer === null) return;
    const isEnd = index === virtualizer.options.count - 1;
    const atEdge = index === 0 || isEnd;
    if (reason === 'none' || (reason === 'keyboard' && atEdge)) {
      queueMicrotask(() => virtualizer.scrollToIndex(index, { align: isEnd ? 'start' : 'end' }));
    }
  };

  return (
    <Combobox
      itemToStringLabel={(part: Part) => part.name}
      items={parts}
      onItemHighlighted={followHighlight}
      onOpenChange={setOpen}
      open={open}
      virtualized
    >
      <div className="flex w-64 flex-col items-start gap-2">
        <Label htmlFor={id}>Find a part</Label>
        <ComboboxInput id={id} placeholder="Search 10,000 parts…" />
      </div>
      <ComboboxPopup>
        <ComboboxEmpty>No parts found.</ComboboxEmpty>
        <ComboboxPrimitive.List>
          <VirtualRows open={open} virtualizerRef={virtualizerRef} />
        </ComboboxPrimitive.List>
      </ComboboxPopup>
    </Combobox>
  );
};
