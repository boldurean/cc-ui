import { Card, CardAction, CardFooter, CardHeader, CardPanel } from '@/registry/default/ui/card';
import { Skeleton } from '@/registry/default/ui/skeleton';

const steps = ['ordered', 'packed', 'on the way', 'here'];

const stepNames = [
  { id: 'first', width: 'w-16' },
  { id: 'middle', width: 'w-14' },
  { id: 'last', width: 'w-16' },
];

const facts = [
  { id: 'supplier', name: 'w-14', value: 'w-31', fade: '' },
  { id: 'delivery', name: 'w-11', value: 'w-24', fade: 'opacity-80' },
  { id: 'address', name: 'w-17', value: 'w-18', fade: 'opacity-60' },
];

// The frame is gray already, so the light that runs over the bars is weaker there.
const onFrame = '[--skeleton-highlight:--alpha(var(--color-white)/32%)]';

const Steps = () => (
  <div className="flex flex-col">
    <div className="flex gap-1">
      {steps.map((step) => (
        <Skeleton className="h-1 flex-1 rounded-full" key={step} />
      ))}
    </div>
    <div className="flex h-9 items-center justify-between">
      {stepNames.map(({ id, width }) => (
        <Skeleton className={`h-2 rounded-full ${width}`} key={id} />
      ))}
    </div>
  </div>
);

export function Skeleton3() {
  return (
    <>
      <output className="sr-only">Getting the order</output>
      <Card aria-busy="true" className="w-full max-w-82">
        <CardHeader>
          <div className="flex h-5 items-center">
            <Skeleton className="h-3.5 w-29 rounded-full" />
          </div>
          <CardAction>
            <Skeleton className="h-5 w-18 rounded-md" />
          </CardAction>
        </CardHeader>
        <CardPanel className="pb-3">
          <Steps />
          {facts.map(({ id, name, value, fade }) => (
            <div className="flex h-10 items-center justify-between border-t" key={id}>
              <Skeleton className={`h-2.5 rounded-full ${name} ${fade}`} />
              <Skeleton className={`h-2.5 rounded-full ${value} ${fade}`} />
            </div>
          ))}
        </CardPanel>
        <CardFooter className="justify-between ps-5">
          <Skeleton className={`h-2.5 w-22 rounded-full ${onFrame}`} />
          <Skeleton className={`h-9 w-23 rounded-lg sm:h-8 ${onFrame}`} />
        </CardFooter>
      </Card>
    </>
  );
}
