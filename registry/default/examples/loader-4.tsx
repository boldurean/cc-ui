import { Loader } from '@/registry/default/ui/loader';

const tiles = [
  { id: 'tickets', label: 'Open tickets', value: '128' },
  { id: 'sla', label: 'SLA met this week', value: '96.4%' },
  { id: 'devices', label: 'Devices online', value: null },
];

export const Loader4 = () => (
  <div className="grid w-full max-w-xl grid-cols-3 gap-4">
    {tiles.map(({ id, label, value }) => (
      <div
        key={id}
        aria-busy={value === null || undefined}
        className="flex flex-col gap-2 rounded-xl border border-black/10 bg-white bg-clip-padding p-4 shadow-[0_1px_2px_rgb(0_0_0/0.05)]"
      >
        <span className="text-[13px] leading-[18px] text-muted-foreground">{label}</span>
        <span className="flex h-[34px] items-center text-[28px] leading-[34px] font-semibold text-navy-950">
          {value ?? <Loader columns={16} label={`Loading ${label.toLowerCase()}`} />}
        </span>
      </div>
    ))}
  </div>
);
