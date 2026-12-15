import { Badge } from '@/registry/default/ui/badge';

const sources = [
  { label: 'Purchase order', color: 'cobalt' },
  { label: 'Transfer', color: 'azure' },
  { label: 'Return', color: 'iris' },
  { label: 'Repair', color: 'ember' },
  { label: 'Loan', color: 'citron' },
  { label: 'Recycling', color: 'jade' },
] as const;

export const Badge14 = () => (
  <div className="flex max-w-64 flex-wrap justify-center gap-2">
    {sources.map(({ label, color }) => (
      <Badge key={label} variant={color}>
        {label}
      </Badge>
    ))}
  </div>
);
