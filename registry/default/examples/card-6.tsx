import { Badge } from '@/registry/default/ui/badge';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const steps = [
  { name: 'Packed at 9:12', reached: true },
  { name: 'Left Leeds', reached: true, silent: true },
  { name: 'In the truck', reached: true, current: true },
  { name: 'At your door', reached: false },
];

const facts = [
  { name: 'Arrives', value: 'Today, 14:00 – 16:00' },
  { name: 'Driver', value: 'Omar Haddad' },
];

export function Card6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>PO-48213</CardTitle>
        <CardAction>
          <Badge variant="info">On its way</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div aria-hidden="true" className="flex gap-1">
            {steps.map(({ name, reached }) => (
              <span
                className={`h-1 flex-1 rounded-full ${reached ? 'bg-primary' : 'bg-foreground/10'}`}
                key={name}
              />
            ))}
          </div>
          <ol className="flex justify-between text-muted-foreground text-xs">
            {steps.map(({ name, silent = false, current = false }) => (
              <li
                aria-current={current ? 'step' : undefined}
                className={
                  silent ? 'sr-only' : 'aria-[current]:font-semibold aria-[current]:text-foreground'
                }
                key={name}
              >
                {name}
              </li>
            ))}
          </ol>
        </div>
        <dl className="flex flex-col gap-2 rounded-lg bg-muted px-4 py-3.5 text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex justify-between gap-4" key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="text-end font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
