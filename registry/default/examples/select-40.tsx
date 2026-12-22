import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectEmpty,
  SelectFilter,
  SelectItem,
  SelectPopup,
  SelectSearch,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = [
  { value: 'amsterdam', label: 'Amsterdam' },
  { value: 'barcelona', label: 'Barcelona' },
  { value: 'berlin', label: 'Berlin' },
  { value: 'bristol', label: 'Bristol' },
  { value: 'brussels', label: 'Brussels' },
  { value: 'cork', label: 'Cork' },
  { value: 'dublin', label: 'Dublin' },
  { value: 'hamburg', label: 'Hamburg' },
  { value: 'lisbon', label: 'Lisbon' },
  { value: 'london', label: 'London' },
  { value: 'lyon', label: 'Lyon' },
  { value: 'madrid', label: 'Madrid' },
  { value: 'milan', label: 'Milan' },
  { value: 'munich', label: 'Munich' },
  { value: 'paris', label: 'Paris' },
  { value: 'vienna', label: 'Vienna' },
];

export function Select40() {
  return (
    <Field className="w-full">
      <FieldLabel>Deliver to</FieldLabel>
      <SelectFilter autoHighlight>
        <Select defaultValue="dublin" items={sites}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup
            search={
              <>
                <SelectSearch aria-label="Find a site" placeholder="e.g. Lisbon" />
                <SelectEmpty>No sites match.</SelectEmpty>
              </>
            }
          >
            {sites.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </SelectFilter>
    </Field>
  );
}
