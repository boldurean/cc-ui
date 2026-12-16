import { Loader } from '@/registry/default/ui/loader';

export const Loader3 = () => (
  <section
    aria-busy="true"
    className="flex w-80 max-w-full flex-col overflow-clip rounded-xl border bg-background bg-clip-padding shadow-xs/5"
  >
    <h3 className="flex h-12 items-center border-b px-4 text-[15px] font-semibold">
      Rack inspection
    </h3>
    <div className="flex h-44 items-center justify-center">
      <Loader label="Loading the report" showLabel />
    </div>
  </section>
);
