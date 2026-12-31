import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

export function RadioGroup3() {
  return (
    <Fieldset className="flex flex-col gap-3">
      <FieldsetLegend className="font-medium text-sm">Plan</FieldsetLegend>
      <RadioGroup defaultValue="r-1">
        <div className="flex items-start gap-2">
          <Radio aria-describedby="r-1-note" id="r-1" value="r-1" />
          <div className="flex flex-col gap-1">
            <Label htmlFor="r-1">Free</Label>
            <p className="text-muted-foreground text-xs" id="r-1-note">
              Basic features for personal use.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Radio aria-describedby="r-2-note" id="r-2" value="r-2" />
          <div className="flex flex-col gap-1">
            <Label htmlFor="r-2">Pro</Label>
            <p className="text-muted-foreground text-xs" id="r-2-note">
              Advanced tools for professionals.
            </p>
          </div>
        </div>
      </RadioGroup>
    </Fieldset>
  );
}
