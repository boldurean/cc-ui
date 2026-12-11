import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

export const DeliverySpeed = () => (
  <RadioGroup aria-label="Delivery speed" name="speed" defaultValue="standard">
    <Label>
      <Radio value="standard" />
      Standard, 3 to 5 days
    </Label>
    <Label>
      <Radio value="express" />
      Express, next day
    </Label>
  </RadioGroup>
);
