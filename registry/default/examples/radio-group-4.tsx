import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

export function RadioGroup4() {
  return (
    <Fieldset className="flex flex-col gap-3">
      <FieldsetLegend className="font-medium text-sm">Support plan</FieldsetLegend>
      <RadioGroup defaultValue="r-1">
        <Label className="flex items-start gap-2 rounded-lg border p-3 hover:bg-accent/50 has-data-checked:border-primary/48 has-data-checked:bg-accent/50">
          <Radio value="r-1" />
          <div className="flex flex-col gap-1">
            <p>Standard</p>
            <p className="text-muted-foreground text-xs">We answer within a working day.</p>
          </div>
        </Label>
        <Label className="flex items-start gap-2 rounded-lg border p-3 hover:bg-accent/50 has-data-checked:border-primary/48 has-data-checked:bg-accent/50">
          <Radio value="r-2" />
          <div className="flex flex-col gap-1">
            <p>Premium</p>
            <p className="text-muted-foreground text-xs">We answer in an hour, day and night.</p>
          </div>
        </Label>
      </RadioGroup>
    </Fieldset>
  );
}
