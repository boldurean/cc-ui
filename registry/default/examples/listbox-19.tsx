'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

// The oldest one comes first.
const tickets = [
  { id: 'T-2059', title: 'Mail does not load', site: 'Cork', time: '8:55' },
  { id: 'T-2063', title: 'No Wi-Fi in Hall 2', site: 'Dublin', time: '9:20' },
  { id: 'T-2065', title: 'Scanners are offline', site: 'Dublin', time: '9:26' },
  { id: 'T-2066', title: 'Stock list does not load', site: 'Dublin', time: '9:31' },
];

type Ticket = (typeof tickets)[number];

const closing: Partial<Record<number, string>> = {
  2: 'the other one closes with it',
  3: 'the other two close with it',
  4: 'the other three close with it',
};

const planFor = (picked: Ticket[]) => {
  const oldest = picked.at(0);
  if (oldest === undefined) return 'No tickets picked. Pick the ones with the same fault.';
  if (picked.length === 1) return '1 ticket picked. Pick one more to merge them.';
  return `${picked.length} tickets picked. ${oldest.id} stays open, ${closing[picked.length] ?? ''}.`;
};

const TicketLine = ({ id, title, site, time }: Ticket) => (
  <span className="flex items-center justify-between gap-3">
    <span className="min-w-0">
      <span className="block">{title}</span>
      <span className="block text-muted-foreground text-xs">
        {id}, {site}
      </span>
    </span>
    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{time}</span>
  </span>
);

export function Listbox19() {
  const [ids, setIds] = useState(['T-2063', 'T-2065', 'T-2066']);
  const picked = tickets.filter(({ id }) => ids.includes(id));

  return (
    <div className="w-full max-w-82">
      <Listbox multiple onValueChange={setIds} value={ids}>
        <ListboxLabel>Which ones are the same fault?</ListboxLabel>
        <ListboxList>
          {tickets.map((ticket) => (
            <ListboxItem key={ticket.id} label={ticket.title} value={ticket.id}>
              <TicketLine {...ticket} />
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <p aria-live="polite" className="mt-3 min-h-8 text-muted-foreground text-xs tabular-nums">
        {planFor(picked)}
      </p>
      <Button className="mt-4 w-full tabular-nums" disabled={picked.length < 2}>
        {picked.length < 2 ? 'Merge tickets' : `Merge ${picked.length} tickets`}
      </Button>
    </div>
  );
}
