import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const items = [
  { label: 'Select a country', value: null },
  { label: 'United States', value: 'us' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Canada', value: 'ca' },
  { label: 'Australia', value: 'au' },
];

export function Field11() {
  return (
    <Field>
      <FieldLabel className="w-full justify-between">
        Country <span className="font-normal text-muted-foreground text-xs">Optional</span>
      </FieldLabel>
      <Select items={items}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {items.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <FieldDescription>Only for deliveries from abroad</FieldDescription>
    </Field>
  );
}
