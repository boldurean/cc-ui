import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';

export const ShippingAlerts = () => (
  <Fieldset className="flex flex-col gap-3">
    <FieldsetLegend className="font-medium text-sm">Shipping alerts</FieldsetLegend>
    <CheckboxGroup>
      <Label>
        <Checkbox value="email" />
        Email
      </Label>
      <Label>
        <Checkbox value="sms" />
        Text message
      </Label>
    </CheckboxGroup>
  </Fieldset>
);
