import { useState } from 'react';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const printers = [
  { id: 'floor-1', name: 'Floor 1, by the stairs' },
  { id: 'floor-2', name: 'Floor 2, print room' },
  { id: 'warehouse', name: 'Warehouse, labels only' },
];

export const PrinterList = () => {
  const [printer, setPrinter] = useState<string | null>('floor-2');

  return (
    <Listbox onValueChange={setPrinter} value={printer}>
      <ListboxLabel>Print to</ListboxLabel>
      <ListboxList>
        {printers.map(({ id, name }) => (
          <ListboxItem key={id} value={id}>
            {name}
          </ListboxItem>
        ))}
      </ListboxList>
    </Listbox>
  );
};
