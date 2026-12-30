import { Loader } from '@/registry/default/ui/loader';
import { Skeleton } from '@/registry/default/ui/skeleton';

export function Skeleton7() {
  return (
    <div aria-busy="true" className="w-full max-w-md rounded-2xl border bg-background p-5">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-3.5 w-33 min-w-0 rounded-full" />
        <Skeleton className="h-9 w-28 shrink-0 rounded-lg sm:h-8" />
      </div>
      <div className="mt-6 flex h-55 items-center justify-center">
        <Loader label="Getting the chart" showLabel />
      </div>
    </div>
  );
}
