import { Loader } from '@/registry/default/ui/loader';

export const Loader3 = () => (
  <section
    aria-busy="true"
    className="flex w-80 flex-col overflow-clip rounded-xl border border-black/10 bg-white bg-clip-padding shadow-[0_1px_2px_rgb(0_0_0/0.05)]"
  >
    <h3 className="flex h-12 items-center border-b border-black/6 px-4 text-[15px] font-semibold">
      Audit log
    </h3>
    <div className="flex h-44 items-center justify-center">
      <Loader label="Loading 2,410 events" showLabel />
    </div>
  </section>
);
