import { Loader } from '@/registry/default/ui/loader';

const surfaces = [
  { id: 'white', surface: 'border border-black/10 bg-white', loader: '' },
  { id: 'gray', surface: 'bg-gray-100', loader: 'text-gray-700' },
  {
    id: 'navy',
    surface: 'bg-navy-950',
    loader: 'text-navy-200 [--loader:var(--color-cobalt-400)]',
  },
];

export const LoaderSurfaces = () => (
  <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
    {surfaces.map(({ id, surface, loader }) => (
      <div key={id} className={`flex h-36 items-center justify-center rounded-2xl ${surface}`}>
        <Loader className={loader} label="Loading report" showLabel />
      </div>
    ))}
  </div>
);
