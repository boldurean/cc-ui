import { Skeleton } from '@/registry/default/ui/skeleton';

export const OrderRowSkeleton = () => (
  <div className="flex items-center gap-4">
    <Skeleton className="size-10 rounded-full" />
    <div className="flex flex-1 flex-col gap-1">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-4 w-24" />
    </div>
  </div>
);
