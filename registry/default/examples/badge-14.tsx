import { Badge } from '@/registry/default/ui/badge';

const colors = [
  { label: 'Cobalt', color: 'cobalt' },
  { label: 'Azure', color: 'azure' },
  { label: 'Iris', color: 'iris' },
  { label: 'Ember', color: 'ember' },
  { label: 'Citron', color: 'citron' },
  { label: 'Jade', color: 'jade' },
] as const;

export const Badge14 = () => (
  <div className="flex max-w-64 flex-wrap justify-center gap-2">
    {colors.map(({ label, color }) => (
      <Badge key={color} variant={color}>
        {label}
      </Badge>
    ))}
  </div>
);
