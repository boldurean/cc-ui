'use client';

import { useVirtualizer, type Virtualizer } from '@tanstack/react-virtual';
import { type RefObject, useImperativeHandle, useRef, useState } from 'react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxPopup,
  ComboboxPrimitive,
  ComboboxStatus,
  useComboboxFilteredItems,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

type Asset = { tag: string; site: string };
type AssetVirtualizer = Virtualizer<HTMLDivElement, Element>;

const sites = ['Dublin', 'Dublin', 'Cork', 'Bristol', 'Dublin', 'Leeds', 'Cork'];

// The tags that are in use between LT-1900 and LT-1999.
const laptops1900 = [
  1903, 1904, 1906, 1908, 1911, 1912, 1915, 1917, 1920, 1921, 1924, 1926, 1929, 1931, 1932, 1935,
  1938, 1940, 1943, 1944, 1947, 1950, 1952, 1955, 1958, 1961, 1963, 1966, 1969, 1972, 1975, 1978,
  1981, 1985, 1989, 1992, 1997,
];

const numbersFrom = (first: number, length: number) =>
  Array.from({ length }, (_, position) => first + position);

const assetsOf = (kind: string, numbers: number[]): Asset[] =>
  numbers.map((number, position) => ({
    tag: `${kind}-${String(number).padStart(4, '0')}`,
    site: sites.at(position % sites.length) ?? 'Dublin',
  }));

// More than two thousand assets. Only the rows in view are on the page at any time.
const assets: Asset[] = [
  ...assetsOf('LT', numbersFrom(1000, 900)),
  ...assetsOf('LT', laptops1900),
  ...assetsOf('LT', numbersFrom(2000, 500)),
  ...assetsOf('SRV', numbersFrom(1, 412)),
  ...assetsOf('SW', numbersFrom(1, 165)),
];

const all = assets.length.toLocaleString('en');

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

const AssetsFound = () => {
  const { length } = useComboboxFilteredItems<Asset>();
  const found = length === assets.length ? all : `${length.toLocaleString('en')} of ${all}`;

  return (
    <ComboboxStatus className="flex justify-between pe-6 pb-0.5 tabular-nums">
      {length > 0 && (
        <>
          {found} assets
          <span aria-hidden="true">Site</span>
        </>
      )}
    </ComboboxStatus>
  );
};

type RowsProps = { open: boolean; query: string; listRef: RefObject<AssetVirtualizer | null> };

const AssetRows = ({ open, query, listRef }: RowsProps) => {
  const found = useComboboxFilteredItems<Asset>();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useVirtualizer({
    count: found.length,
    enabled: open,
    estimateSize: () => 28,
    getScrollElement: () => scrollRef.current,
    overscan: 10,
    paddingEnd: 4,
    paddingStart: 4,
    scrollPaddingEnd: 4,
    scrollPaddingStart: 4,
  });
  useImperativeHandle(listRef, () => virtualizer);

  if (found.length === 0) return null;

  return (
    <div
      className="h-[min(12.75rem,var(--rows-height))] max-h-[calc(var(--available-height)-2.5rem)] overflow-auto overscroll-contain"
      ref={scrollRef}
      role="presentation"
      style={{ '--rows-height': `${virtualizer.getTotalSize()}px` } as React.CSSProperties}
    >
      <div
        className="relative mx-1"
        role="presentation"
        style={{ height: virtualizer.getTotalSize() }}
      >
        {virtualizer.getVirtualItems().map(({ index, key, start }) => (
          <ComboboxItem
            aria-posinset={index + 1}
            aria-setsize={found.length}
            className="absolute inset-x-0 top-0"
            data-index={index}
            index={index}
            key={key}
            ref={virtualizer.measureElement}
            style={{ transform: `translateY(${start}px)` }}
            value={found.at(index)}
          >
            <span className="flex items-baseline justify-between gap-3 tabular-nums">
              <span>
                <Match query={query} text={found.at(index)?.tag ?? ''} />
              </span>
              <span className="text-muted-foreground text-xs">{found.at(index)?.site}</span>
            </span>
          </ComboboxItem>
        ))}
      </div>
    </div>
  );
};

export function Combobox30() {
  const [open, setOpen] = useState(false);
  const [asset, setAsset] = useState<Asset | null>(null);
  const [text, setText] = useState('');
  const listRef = useRef<AssetVirtualizer | null>(null);
  // The tag of the picked asset stands in the field. It is not a search.
  const query = text === asset?.tag ? '' : text.trim();

  // The keyboard can jump from the last row to the first. The list has to follow.
  const followHighlight = (
    item: Asset | undefined,
    { index, reason }: { index: number; reason: string }
  ) => {
    if (item === undefined || reason === 'pointer') return;
    queueMicrotask(() => listRef.current?.scrollToIndex(index, { align: 'auto' }));
  };

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Asset tag</FieldLabel>
      <Combobox
        autoHighlight
        itemToStringLabel={({ tag }: Asset) => tag}
        items={assets}
        onInputValueChange={setText}
        onItemHighlighted={followHighlight}
        onOpenChange={setOpen}
        onValueChange={setAsset}
        open={open}
        value={asset}
        virtualized
      >
        <ComboboxInput
          placeholder="e.g. LT-1903"
          triggerProps={{ 'aria-label': 'Show all assets' }}
        />
        <ComboboxPopup>
          <AssetsFound />
          <ComboboxEmpty>No assets match</ComboboxEmpty>
          <ComboboxPrimitive.List>
            <AssetRows listRef={listRef} open={open} query={query} />
          </ComboboxPrimitive.List>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription aria-live="polite">
        {asset === null ? 'On the sticker under the device' : `${asset.tag} is in ${asset.site}`}
      </FieldDescription>
    </Field>
  );
}
