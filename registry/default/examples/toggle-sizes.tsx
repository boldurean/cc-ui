import { PinIcon } from 'lucide-react';
import { Toggle } from '@/registry/default/ui/toggle';

const sizes = ['sm', 'default', 'lg'] as const;

export const ToggleSizes = () => (
  <div className="flex flex-col items-center gap-5">
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sizes.map((size) => (
        <Toggle key={size} size={size} variant="outline">
          Pinned
        </Toggle>
      ))}
    </div>
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sizes.map((size) => (
        <Toggle aria-label="Pinned" key={size} size={size} variant="outline">
          <PinIcon />
        </Toggle>
      ))}
    </div>
  </div>
);
