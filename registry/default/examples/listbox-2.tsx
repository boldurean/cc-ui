'use client';

import { useState } from 'react';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const columns = [
  { id: 'number', name: 'Order number' },
  { id: 'supplier', name: 'Supplier' },
  { id: 'site', name: 'Site' },
  { id: 'ordered', name: 'Ordered on' },
  { id: 'due', name: 'Due on' },
  { id: 'items', name: 'Items' },
  { id: 'total', name: 'Total' },
];

export function Listbox2() {
  const [shown, setShown] = useState(['number', 'supplier', 'due', 'total']);

  return (
    <div className="w-full">
      <Listbox multiple onValueChange={setShown} value={shown}>
        <ListboxLabel>Columns in the export</ListboxLabel>
        <ListboxList>
          {columns.map(({ id, name }) => (
            <ListboxItem key={id} value={id}>
              {name}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <p aria-live="polite" className="mt-2 text-muted-foreground text-xs">
        {shown.length} of {columns.length} columns
      </p>
    </div>
  );
}
