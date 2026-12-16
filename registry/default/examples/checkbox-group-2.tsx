import { useId } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

export function CheckboxGroup2() {
  const id = useId();

  return (
    <div className="flex flex-col gap-3">
      <p className="font-medium text-sm" id={id}>
        Frameworks
      </p>
      <CheckboxGroup aria-labelledby={id} defaultValue={['next']}>
        <Label>
          <Checkbox value="next" />
          Next.js
        </Label>
        <Label>
          <Checkbox disabled value="vite" />
          Vite
        </Label>
        <Label>
          <Checkbox value="astro" />
          Astro
        </Label>
      </CheckboxGroup>
    </div>
  );
}
