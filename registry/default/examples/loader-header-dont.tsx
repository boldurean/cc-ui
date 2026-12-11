import { Loader } from '@/registry/default/ui/loader';

const sites = [
  { id: 'gla', name: 'Glasgow DC', devices: 412 },
  { id: 'bri', name: 'Bristol Office', devices: 96 },
];

const SiteRows = () => (
  <ul>
    {sites.map(({ id, name, devices }) => (
      <li
        key={id}
        className="flex h-10 items-center border-b border-black/6 px-4 text-sm last:border-b-0"
      >
        <span className="min-w-0 flex-1 truncate">{name}</span>
        <span className="w-24 shrink-0 text-end text-muted-foreground">{devices} devices</span>
      </li>
    ))}
  </ul>
);

// Don't: the full strip squeezed between the title and the edge of the card.
export const LoaderHeaderDont = () => (
  <section className="flex w-64 flex-col overflow-clip rounded-xl border border-black/10 bg-white bg-clip-padding text-start shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
    <header className="flex h-11 items-center justify-between gap-0.5 border-b border-black/6 ps-4 pe-1">
      <h3 className="text-[15px] font-semibold">Sites</h3>
      <Loader label="Refreshing sites" />
    </header>
    <SiteRows />
  </section>
);
