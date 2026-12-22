import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/registry/default/ui/listbox';

const rooms = [
  { name: 'Dublin', racks: ['Rack A4', 'Rack A5', 'Rack A6', 'Rack B1'] },
  { name: 'Cork', racks: ['Rack C1', 'Rack C2', 'Rack C3'] },
  { name: 'Bristol', racks: ['Rack D1', 'Rack D2', 'Rack D3'] },
];

export function Listbox4() {
  return (
    <div className="w-full">
      <Listbox defaultValue="Rack A5">
        <ListboxLabel>Rack for the new server</ListboxLabel>
        <ListboxList className="max-h-64">
          {rooms.map(({ name, racks }) => (
            <ListboxGroup key={name}>
              <ListboxGroupLabel>{name}</ListboxGroupLabel>
              {racks.map((rack) => (
                <ListboxItem key={rack} value={rack}>
                  {rack}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  );
}
