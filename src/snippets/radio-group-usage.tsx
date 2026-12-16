import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

export const DeliverySpeed = () => (
  <Fieldset className="flex flex-col gap-3">
    <FieldsetLegend className="font-medium text-sm">Delivery speed</FieldsetLegend>
    <RadioGroup name="speed" defaultValue="standard">
      <Label>
        <Radio value="standard" />
        Standard, 3 to 5 days
      </Label>
      <Label>
        <Radio value="express" />
        Express, next day
      </Label>
    </RadioGroup>
  </Fieldset>
);
