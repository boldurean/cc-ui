import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const laptops = [
  { id: '13', name: 'Laptop, 13 inch', detail: 'Light, for people who travel' },
  { id: '14', name: 'Laptop, 14 inch', detail: 'The usual one' },
  { id: '16', name: 'Laptop, 16 inch', detail: 'For drawings and video. Needs a yes' },
  { id: 'rugged', name: 'Rugged laptop', detail: 'Out of stock until 12 January', out: true },
];

export function Listbox5() {
  return (
    <div className="w-full">
      <Listbox defaultValue="14">
        <ListboxLabel>Laptop</ListboxLabel>
        <ListboxList>
          {laptops.map(({ id, name, detail, out }) => (
            <ListboxItem disabled={out} key={id} label={name} value={id}>
              <span className="block">{name}</span>
              <span className="block text-muted-foreground text-xs">{detail}</span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  );
}
