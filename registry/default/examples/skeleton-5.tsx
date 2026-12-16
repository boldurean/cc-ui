import { ChevronLeftIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Skeleton } from '@/registry/default/ui/skeleton';

const numbers = [
  { id: 'racks', amount: 'w-9', name: 'w-12' },
  { id: 'people', amount: 'w-6', name: 'w-10' },
  { id: 'tickets', amount: 'w-7.5', name: 'w-14' },
];

const NumbersSkeleton = () => (
  <div className="grid grid-cols-3 divide-x rounded-xl border">
    {numbers.map(({ id, amount, name }) => (
      <div className="flex flex-col gap-0.5 p-3" key={id}>
        <div className="flex h-5 items-center">
          <Skeleton className={`h-3.5 rounded-full ${amount}`} />
        </div>
        <div className="flex h-4 items-center">
          <Skeleton className={`h-2 max-w-full rounded-full ${name}`} />
        </div>
      </div>
    ))}
  </div>
);

export function Skeleton5() {
  return (
    <div className="w-full max-w-82 overflow-hidden rounded-2xl border bg-background">
      <div className="flex h-10 items-center border-b px-1.5">
        <Button className="font-normal" size="sm" variant="ghost">
          <ChevronLeftIcon aria-hidden="true" />
          All sites
        </Button>
      </div>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-0.5">
          <p className="font-bold font-heading text-xl leading-7">Dublin</p>
          <p className="text-muted-foreground text-sm">8 Dock Road</p>
        </div>
        <output className="sr-only">Getting the numbers for Dublin</output>
        <div aria-busy="true" className="flex flex-col gap-4">
          <NumbersSkeleton />
          <Skeleton className="mask-b-to-[200%] h-16 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
