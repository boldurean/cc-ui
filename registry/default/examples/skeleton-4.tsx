import { Skeleton } from '@/registry/default/ui/skeleton';

// Each row fades a little more, so the list reads as one that goes on.
const rows = [
  { id: 'first', name: 'w-21', role: 'w-37', site: 'w-12', fade: '' },
  { id: 'second', name: 'w-27', role: 'w-41', site: 'w-9', fade: 'opacity-85' },
  { id: 'third', name: 'w-23', role: 'w-35', site: 'w-14', fade: 'opacity-70' },
  { id: 'fourth', name: 'w-19', role: 'w-33', site: 'w-11', fade: 'opacity-55' },
  { id: 'fifth', name: 'w-25', role: 'w-38', site: 'w-10', fade: 'opacity-40' },
];

type Row = (typeof rows)[number];

const PersonSkeleton = ({ name, role, site, fade }: Omit<Row, 'id'>) => (
  <div className={`flex h-14 items-center gap-3 px-4 ${fade}`}>
    <Skeleton className="size-7 shrink-0 rounded-full" />
    <div className="min-w-0 flex-1">
      <div className="flex h-5 items-center">
        <Skeleton className={`h-2.5 max-w-full rounded-full ${name}`} />
      </div>
      <div className="flex h-4 items-center">
        <Skeleton className={`h-2 max-w-full rounded-full ${role}`} />
      </div>
    </div>
    <Skeleton className={`h-2 shrink-0 rounded-full ${site}`} />
  </div>
);

export function Skeleton4() {
  return (
    <>
      <output className="sr-only">Getting the people</output>
      <div
        aria-busy="true"
        className="w-full max-w-82 divide-y overflow-hidden rounded-2xl border bg-background"
      >
        {rows.map(({ id, ...row }) => (
          <div key={id}>
            <PersonSkeleton {...row} />
          </div>
        ))}
      </div>
    </>
  );
}
