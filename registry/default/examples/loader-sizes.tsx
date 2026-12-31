import { Loader } from '@/registry/default/ui/loader';

export const LoaderSizes = () => (
  <div className="flex flex-col items-center gap-8">
    <Loader label="Loading the report" />
    <Loader columns={16} label="Refreshing sites" />
    <Loader label="Searching" size="compact" />
  </div>
);
