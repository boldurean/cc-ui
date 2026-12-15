import { CheckIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';

const nextSteps = [
  { day: 'Today', step: 'Hartmann packs the cables' },
  { day: '16 December', step: 'The truck leaves at 8:00' },
  { day: '17 December', step: 'They are on shelf B4 in Dublin' },
];

const OrderHead = () => (
  <div className="flex items-start justify-between gap-4">
    <div>
      <p className="font-semibold tabular-nums">PO-48213</p>
      <p className="text-muted-foreground text-sm">240 patch cables, 3 m</p>
    </div>
    <p className="font-semibold tabular-nums">€960</p>
  </div>
);

export function Alert15() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <OrderHead />
      <Alert className="gap-x-3 px-4" variant="success">
        <CheckIcon aria-hidden="true" />
        <AlertTitle>Your order is in</AlertTitle>
        <AlertDescription className="gap-3">
          <p>Hartmann said yes at 14:50.</p>
          <dl className="flex flex-col gap-2 border-success/20 border-t pt-3">
            {nextSteps.map(({ day, step }) => (
              <div className="flex gap-3" key={day}>
                <dt className="w-23 shrink-0 font-medium text-foreground">{day}</dt>
                <dd>{step}</dd>
              </div>
            ))}
          </dl>
        </AlertDescription>
      </Alert>
      <div className="flex gap-2">
        <Button variant="outline">See the order</Button>
        <Button variant="ghost">Start another</Button>
      </div>
    </div>
  );
}
