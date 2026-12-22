import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const printers = [
  { id: 'reception', name: 'Reception' },
  { id: 'floor-1', name: 'Floor 1, by the stairs' },
  { id: 'floor-2', name: 'Floor 2, print room' },
  { id: 'floor-3', name: 'Floor 3, by the kitchen' },
  { id: 'warehouse', name: 'Warehouse, labels only' },
];

export function Listbox1() {
  return (
    <div className="w-full">
      <Listbox defaultValue="floor-2">
        <ListboxLabel>Print to</ListboxLabel>
        <ListboxList>
          {printers.map(({ id, name }) => (
            <ListboxItem key={id} value={id}>
              {name}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  );
}
