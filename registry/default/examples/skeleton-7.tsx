import { Skeleton } from '@/registry/default/ui/skeleton';

const amounts = [
  { id: 'highest', width: 'w-6' },
  { id: 'high', width: 'w-6' },
  { id: 'low', width: 'w-6' },
  { id: 'zero', width: 'w-3' },
];

const weeks = [
  { week: 42, height: 'h-21' },
  { week: 43, height: 'h-28' },
  { week: 44, height: 'h-24' },
  { week: 45, height: 'h-35' },
  { week: 46, height: 'h-31' },
  { week: 47, height: 'h-42' },
  { week: 48, height: 'h-37' },
  { week: 49, height: 'h-27' },
  { week: 50, height: 'h-33' },
];

const AmountsSkeleton = () => (
  <div className="flex h-49 w-6 shrink-0 flex-col justify-between">
    {amounts.map(({ id, width }) => (
      <Skeleton className={`h-2 rounded-full ${width}`} key={id} />
    ))}
  </div>
);

const BarsSkeleton = () => (
  <div className="flex min-w-0 flex-1 gap-1.5 @sm:gap-2.5">
    {weeks.map(({ week, height }) => (
      <div className="flex flex-1 flex-col items-center gap-4" key={week}>
        <div className="flex h-49 w-full items-end">
          <Skeleton className={`mask-b-to-[200%] w-full rounded-t-md rounded-b-none ${height}`} />
        </div>
        <Skeleton className="h-2 w-full max-w-5.5 rounded-full" />
      </div>
    ))}
  </div>
);

export function Skeleton7() {
  return (
    <>
      <output className="sr-only">Getting the chart</output>
      <div
        aria-busy="true"
        className="@container w-full max-w-md rounded-2xl border bg-background p-5"
      >
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-3.5 w-33 min-w-0 rounded-full" />
          <Skeleton className="h-9 w-28 shrink-0 rounded-lg sm:h-8" />
        </div>
        <div className="relative mt-6 flex gap-4">
          <AmountsSkeleton />
          <BarsSkeleton />
          <div className="absolute start-10 end-0 top-49 border-t" />
        </div>
      </div>
    </>
  );
}
