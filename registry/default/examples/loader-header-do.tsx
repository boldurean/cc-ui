import { Loader } from '@/registry/default/ui/loader';

const sites = [
  { id: 'gla', name: 'Glasgow DC', devices: 412 },
  { id: 'bri', name: 'Bristol Office', devices: 96 },
];

const SiteRows = () => (
  <ul>
    {sites.map(({ id, name, devices }) => (
      <li key={id} className="flex h-10 items-center border-b px-4 text-sm last:border-b-0">
        <span className="min-w-0 flex-1 truncate">{name}</span>
        <span className="w-24 shrink-0 text-end text-muted-foreground">{devices} devices</span>
      </li>
    ))}
  </ul>
);

// Do: the same card steps down to 16 columns, at the end of the header, 16 px from the edge.
export const LoaderHeaderDo = () => (
  <section className="flex w-64 max-w-full flex-col overflow-clip rounded-xl border bg-background bg-clip-padding text-start shadow-xs/5">
    <header className="flex h-11 items-center justify-between border-b px-4">
      <h3 className="text-[15px] font-semibold">Sites</h3>
      <Loader columns={16} label="Refreshing sites" />
    </header>
    <SiteRows />
  </section>
);
