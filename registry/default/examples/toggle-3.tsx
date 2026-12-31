import { BoldIcon, PinIcon } from 'lucide-react';
import { Toggle } from '@/registry/default/ui/toggle';

export function Toggle3() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Toggle aria-label="Bold" variant="outline">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline">
        <PinIcon aria-hidden="true" />
        Pinned
      </Toggle>
    </div>
  );
}
