import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

export function RadioGroup2() {
  return (
    <Fieldset className="flex flex-col gap-3">
      <FieldsetLegend className="font-medium text-sm">Framework</FieldsetLegend>
      <RadioGroup defaultValue="next">
        <Label>
          <Radio value="next" /> Next.js
        </Label>
        <Label>
          <Radio disabled value="vite" /> Vite
        </Label>
        <Label>
          <Radio value="astro" /> Astro
        </Label>
      </RadioGroup>
    </Fieldset>
  );
}
