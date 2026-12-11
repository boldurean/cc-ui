import { useNavigate } from '@tanstack/react-router';
import { useFetchSearch, useHighlightQuery } from 'fumadocs-core/search/client';
import type { ReactNode } from 'react';
import { type Hit, hitsOf, resultLabel } from '@/components/docs/search-text';
import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogPrimitive,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

const PageIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none">
    <path
      d="M5.5 3.5H11.5L14.5 6.5V16.5H5.5V3.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M11.5 3.5V6.5H14.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const icons: Partial<Record<Hit['type'], ReactNode>> = {
  page: <PageIcon />,
  heading: <span className="font-mono text-xs">#</span>,
};

const Row = ({ hit, query, onOpen }: { hit: Hit; query: string; onOpen: (hit: Hit) => void }) => {
  const highlight = useHighlightQuery(query);

  return (
    <CommandItem value={hit} onClick={() => onOpen(hit)} className="gap-2.5">
      <span className="flex w-4 shrink-0 justify-center text-muted-foreground">
        {icons[hit.type]}
      </span>
      <span
        ref={highlight}
        className={
          hit.type === 'text'
            ? 'min-w-0 flex-1 truncate text-muted-foreground'
            : 'min-w-0 flex-1 truncate font-medium'
        }
      >
        {hit.text}
      </span>
      {hit.trail ? (
        <span className="shrink-0 text-xs text-muted-foreground">{hit.trail}</span>
      ) : null}
    </CommandItem>
  );
};

const Hints = () => (
  <div className="flex items-center gap-4 pointer-coarse:hidden">
    <span className="flex items-center gap-2">
      <KbdGroup>
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
      </KbdGroup>
      Move
    </span>
    <span className="flex items-center gap-2">
      <Kbd>↵</Kbd>
      Open
    </span>
    <span className="flex items-center gap-2">
      <Kbd>Esc</Kbd>
      Close
    </span>
  </div>
);

type DocsSearchDialogProps = { open: boolean; onOpenChange: (open: boolean) => void };

export const DocsSearchDialog = ({ open, onOpenChange }: DocsSearchDialogProps) => {
  const { search, onSearchChange, data } = useFetchSearch();
  const navigate = useNavigate();
  const hits = data ? hitsOf(data.items) : [];
  // Before a query there is nothing to move through, so only the field shows. The list comes with
  // the first query, and the footer with its key hints only once something is found.
  const asked = search.length > 0;
  const found = asked && hits.length > 0;

  const openHit = (hit: Hit) => {
    onOpenChange(false);
    void navigate({ href: hit.url });
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandDialogPopup className="[&_::highlight(fd-search)]:bg-info/16">
        <Command
          items={hits}
          filter={null}
          value={search}
          onValueChange={onSearchChange}
          itemToStringValue={(value) => hits.find((hit) => hit === value)?.text ?? ''}
        >
          <CommandInput placeholder="Search components, tokens…" />
          {asked ? (
            <CommandPanel>
              {/* While a query loads there is no data yet, so say nothing rather than No results. */}
              <CommandEmpty>{data ? 'No results' : null}</CommandEmpty>
              <CommandList>
                {(hit: Hit) => <Row key={hit.id} hit={hit} query={search} onOpen={openHit} />}
              </CommandList>
            </CommandPanel>
          ) : null}
          {found ? (
            <CommandFooter>
              <output className="tabular-nums">{resultLabel(hits.length)}</output>
              <Hints />
              <CommandDialogPrimitive.Close
                render={<Button variant="ghost" size="sm" className="pointer-fine:hidden" />}
              >
                Cancel
              </CommandDialogPrimitive.Close>
            </CommandFooter>
          ) : null}
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  );
};
