import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

const SitePopup = () => (
  <SelectPopup>
    {sites.map((site) => (
      <SelectItem key={site} value={site}>
        {site}
      </SelectItem>
    ))}
  </SelectPopup>
);

export function SelectStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field disabled>
        <FieldLabel>Billed to</FieldLabel>
        <Select defaultValue="Leeds">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SitePopup />
        </Select>
      </Field>
      <Field>
        <FieldLabel>Deliver to</FieldLabel>
        <Select defaultValue="Dublin" readOnly>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SitePopup />
        </Select>
      </Field>
      <Field invalid>
        <FieldLabel>Collect from</FieldLabel>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Pick a site" />
          </SelectTrigger>
          <SitePopup />
        </Select>
        <FieldError match>Pick the site where the old laptops are.</FieldError>
      </Field>
    </div>
  );
}
