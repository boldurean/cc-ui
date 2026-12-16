import { Loader } from '@/registry/default/ui/loader';

export const LoaderDemo = () => (
  <div className="flex h-32 w-80 max-w-full items-center justify-center rounded-xl border bg-background shadow-xs/5">
    <Loader label="Loading 142 bins" showLabel />
  </div>
);
