import { Badge } from '@/registry/default/ui/badge';

const groups = [
  {
    name: 'State',
    badges: [
      { label: 'Draft', variant: 'secondary' },
      { label: 'On its way', variant: 'info' },
      { label: 'Ready', variant: 'success' },
      { label: 'Low', variant: 'warning' },
      { label: 'Broken', variant: 'error' },
    ],
  },
  {
    name: 'Kind',
    badges: [
      { label: 'Server', variant: 'cobalt' },
      { label: 'Network', variant: 'iris' },
      { label: 'Storage', variant: 'ember' },
    ],
  },
  {
    name: 'Count',
    badges: [
      { label: '3', variant: 'secondary' },
      { label: '12', variant: 'secondary' },
      { label: '99+', variant: 'secondary' },
    ],
  },
] as const;

export function Badge15() {
  return (
    <dl className="w-full max-w-md rounded-2xl border bg-background px-6 shadow-xs/5">
      {groups.map(({ name, badges }) => (
        <div className="flex items-center gap-4 border-t py-8 first:border-t-0" key={name}>
          <dt className="w-16 shrink-0 text-muted-foreground text-sm">{name}</dt>
          <dd className="flex flex-wrap gap-2 tabular-nums">
            {badges.map(({ label, variant }) => (
              <Badge key={label} variant={variant}>
                {label}
              </Badge>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
