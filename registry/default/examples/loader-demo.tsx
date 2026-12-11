import { Loader } from '@/registry/default/ui/loader';

export const LoaderDemo = () => (
  <div className="flex h-32 w-80 items-center justify-center rounded-xl border border-black/10 bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05)]">
    <Loader label="Loading 142 bins" showLabel />
  </div>
);
