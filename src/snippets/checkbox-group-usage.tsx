import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

export const ShippingAlerts = () => (
  <CheckboxGroup aria-label="Shipping alerts" defaultValue={['email']}>
    <Label>
      <Checkbox value="email" />
      Email
    </Label>
    <Label>
      <Checkbox value="sms" />
      Text message
    </Label>
  </CheckboxGroup>
);
