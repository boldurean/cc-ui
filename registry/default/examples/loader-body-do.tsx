import { Loader } from '@/registry/default/ui/loader';

// Do: the strip at its own width, centered in the space the content will take.
export const LoaderBodyDo = () => (
  <section
    aria-busy="true"
    className="flex w-64 flex-col overflow-clip rounded-xl border border-black/10 bg-white bg-clip-padding text-start shadow-[0_1px_2px_rgb(0_0_0/0.05)]"
  >
    <h3 className="flex h-11 items-center border-b border-black/6 px-4 text-[15px] font-semibold">
      Sites
    </h3>
    <div className="flex h-28 items-center justify-center">
      <Loader label="Loading sites" showLabel />
    </div>
  </section>
);
