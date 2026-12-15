import { Search } from 'lucide-react';
import { Loader } from '@/registry/default/ui/loader';

export const Loader2 = () => (
  <label className="flex h-9 w-60 items-center gap-2 rounded-lg border border-black/10 bg-white bg-clip-padding px-2.5 shadow-[0_1px_2px_rgb(0_0_0/0.05)] focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
    <Search aria-hidden="true" className="size-4 shrink-0 text-gray-600" />
    <span className="sr-only">Search people</span>
    <input
      defaultValue="Anton Kly"
      className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none"
    />
    <span className="inline-flex size-4 items-center justify-center text-gray-600">
      <Loader size="compact" label="Searching" />
    </span>
  </label>
);
