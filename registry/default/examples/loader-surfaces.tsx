import { Loader } from '@/registry/default/ui/loader';

const surfaces = [
  { id: 'white', surface: 'border bg-background', loader: '' },
  { id: 'gray', surface: 'bg-muted', loader: 'text-muted-foreground' },
  {
    id: 'navy',
    surface: 'bg-navy-950',
    loader: 'text-navy-200 [--loader:var(--color-cobalt-400)]',
  },
];

export const LoaderSurfaces = () => (
  <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(13.5rem,1fr))] gap-4">
    {surfaces.map(({ id, surface, loader }) => (
      <div key={id} className={`flex h-36 items-center justify-center rounded-2xl ${surface}`}>
        <Loader className={loader} label="Loading report" showLabel />
      </div>
    ))}
  </div>
);
