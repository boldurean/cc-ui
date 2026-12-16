import { Skeleton } from '@/registry/default/ui/skeleton';

type FieldSkeletonProps = { label: string; control?: string; className?: string };

const FieldSkeleton = ({ label, control = 'h-9 sm:h-8', className = '' }: FieldSkeletonProps) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <div className="flex h-4 items-center">
      <Skeleton className={`h-2.5 rounded-full ${label}`} />
    </div>
    <Skeleton className={`rounded-lg ${control}`} />
  </div>
);

export function Skeleton6() {
  return (
    <>
      <output className="sr-only">Getting the form</output>
      <div aria-busy="true" className="flex w-full max-w-82 flex-col gap-4">
        <FieldSkeleton label="w-18" />
        <div className="flex gap-3 opacity-85">
          <FieldSkeleton className="flex-1" label="w-13" />
          <FieldSkeleton className="w-28" label="w-9" />
        </div>
        <FieldSkeleton className="opacity-70" control="h-20.5 sm:h-17.5" label="w-24" />
        <div className="flex justify-end gap-2 opacity-55">
          <Skeleton className="h-9 w-18 rounded-lg sm:h-8" />
          <Skeleton className="h-9 w-24 rounded-lg sm:h-8" />
        </div>
      </div>
    </>
  );
}
