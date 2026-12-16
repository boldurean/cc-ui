'use client';

import { useVirtualizer, type Virtualizer } from '@tanstack/react-virtual';
import { type RefObject, useId, useImperativeHandle, useRef } from 'react';
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompletePopup,
  AutocompletePrimitive,
  useAutocompleteFilteredItems,
} from '@/registry/default/ui/autocomplete';
import { Label } from '@/registry/default/ui/label';

type Order = { id: string; label: string };

const sites = ['Leeds', 'Bristol', 'Glasgow', 'Dublin', 'Belfast', 'Norwich'];

// Ten thousand orders. Only the rows in view are on the page at any time.
const orders: Order[] = Array.from({ length: 10_000 }, (_, position) => ({
  id: String(10_001 + position),
  label: `Order ${10_001 + position} · ${sites.at(position % sites.length)}`,
}));

type OrderVirtualizer = Virtualizer<HTMLDivElement, Element>;

const VirtualRows = ({
  virtualizerRef,
}: {
  virtualizerRef: RefObject<OrderVirtualizer | null>;
}) => {
  const filtered = useAutocompleteFilteredItems<Order>();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useVirtualizer({
    count: filtered.length,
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
          <AutocompleteItem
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
            {filtered.at(index)?.label}
          </AutocompleteItem>
        ))}
      </div>
    </div>
  );
};

export const Autocomplete16 = () => {
  const id = useId();
  const virtualizerRef = useRef<OrderVirtualizer | null>(null);

  // Keep the highlighted row in view when the keyboard wraps from the last row to the first.
  const followHighlight = (
    item: Order | undefined,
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
    <Autocomplete
      itemToStringValue={(order: Order) => order.label}
      items={orders}
      onItemHighlighted={followHighlight}
      openOnInputClick
      virtualized
    >
      <div className="flex w-72 max-w-full flex-col items-start gap-2">
        <Label htmlFor={id}>Find an order</Label>
        <AutocompleteInput id={id} placeholder="e.g. Order 10042" />
      </div>
      <AutocompletePopup>
        <AutocompleteEmpty>No orders match.</AutocompleteEmpty>
        <AutocompletePrimitive.List>
          <VirtualRows virtualizerRef={virtualizerRef} />
        </AutocompletePrimitive.List>
      </AutocompletePopup>
    </Autocomplete>
  );
};
