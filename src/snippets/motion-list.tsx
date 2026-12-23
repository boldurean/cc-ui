import { AnimatedList, AnimatedListItem } from '@/registry/default/ui/animated-list';
import { Button } from '@/registry/default/ui/button';

type OrderLinesProps = { names: readonly string[]; onRemove: (name: string) => void };

export const OrderLines = ({ names, onRemove }: OrderLinesProps) => (
  <AnimatedList aria-label="Things in the order">
    {names.map((name) => (
      <AnimatedListItem className="flex items-center justify-between" key={name}>
        {name}
        <Button aria-label={`Remove ${name}`} onClick={() => onRemove(name)} variant="ghost">
          Remove
        </Button>
      </AnimatedListItem>
    ))}
  </AnimatedList>
);
