import { PencilIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

const sizes = ['xs', 'sm', 'default', 'lg', 'xl'] as const;
const iconSizes = ['icon-xs', 'icon-sm', 'icon', 'icon-lg', 'icon-xl'] as const;

export function ButtonSizes() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {sizes.map((size) => (
          <Button key={size} size={size} variant="outline">
            Edit
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {iconSizes.map((size) => (
          <Button aria-label="Edit" key={size} size={size} variant="outline">
            <PencilIcon />
          </Button>
        ))}
      </div>
    </div>
  );
}
