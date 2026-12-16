import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

export function Checkbox4() {
  return (
    <Label className="flex items-start gap-2 rounded-lg border p-3 hover:bg-accent/50 has-data-checked:border-primary/48 has-data-checked:bg-accent/50">
      <Checkbox defaultChecked />
      <div className="flex flex-col gap-1">
        <p>Set up the laptops first</p>
        <p className="text-muted-foreground text-xs">
          We install your apps, so they arrive two days later.
        </p>
      </div>
    </Label>
  );
}
