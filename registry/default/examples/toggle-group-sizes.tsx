import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const sizes = ['sm', 'default', 'lg'] as const;

export const ToggleGroupSizes = () => (
  <div className="flex flex-wrap items-center justify-center gap-6">
    {sizes.map((size) => (
      <ToggleGroup aria-label="Text style" defaultValue={['bold']} key={size} multiple size={size}>
        <ToggleGroupItem aria-label="Bold" value="bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Italic" value="italic">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Underline" value="underline">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    ))}
  </div>
);
