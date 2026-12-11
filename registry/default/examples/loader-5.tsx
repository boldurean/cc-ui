import { Loader } from '@/registry/default/ui/loader';

const sites = [
  { id: 'gla', name: 'Glasgow DC', devices: 412 },
  { id: 'bri', name: 'Bristol Office', devices: 96 },
  { id: 'ncl', name: 'Newcastle Hub', devices: 230 },
];

export const Loader5 = () => (
  <section className="flex w-full max-w-md flex-col overflow-clip rounded-xl border border-black/10 bg-white bg-clip-padding shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
    <header className="flex h-12 items-center justify-between gap-3 border-b border-black/6 px-4">
      <h3 className="text-[15px] font-semibold">Sites</h3>
      <Loader columns={16} label="Refreshing sites" />
    </header>
    <ul>
      {sites.map(({ id, name, devices }) => (
        <li
          key={id}
          className="flex h-12 items-center border-b border-black/6 px-4 text-sm last:border-b-0"
        >
          <span className="min-w-0 flex-1 truncate">{name}</span>
          <span className="w-28 shrink-0 text-end text-gray-700">{devices} devices</span>
        </li>
      ))}
    </ul>
  </section>
);
