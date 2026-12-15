import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const parts = [
  { name: 'Enough', count: 1020, color: 'bg-success' },
  { name: 'Order soon', count: 186, color: 'bg-warning' },
  { name: 'None left', count: 78, color: 'bg-destructive' },
];

const total = parts.reduce((sum, { count }) => sum + count, 0);

export function Card3() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Stock health</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">
          {total.toLocaleString('en')} parts
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div aria-hidden="true" className="flex h-2.5 gap-0.75">
          {parts.map(({ name, count, color }) => (
            <span className={`rounded-full ${color}`} key={name} style={{ flexGrow: count }} />
          ))}
        </div>
        <dl className="flex flex-col gap-2 text-sm">
          {parts.map(({ name, count, color }) => (
            <div className="flex items-center gap-2" key={name}>
              <span aria-hidden="true" className={`size-2 rounded-full ${color}`} />
              <dt className="flex-1">{name}</dt>
              <dd className="font-medium tabular-nums">{count.toLocaleString('en')}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
