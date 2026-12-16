import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

export function Select39() {
  return (
    <Field>
      <FieldLabel>Deliver to</FieldLabel>
      <Select readOnly value="Dublin">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {sites.map((site) => (
            <SelectItem key={site} value={site}>
              {site}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </Field>
  );
}
