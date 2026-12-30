import { Loader } from '@/registry/default/ui/loader';

export const PageStart = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex animate-page-start-in items-start justify-center md:sticky md:top-17 md:bottom-auto md:mt-14 md:-mb-14 md:h-0 in-data-[alive=now]:animate-page-start-out in-[[data-alive='']]:hidden"
    data-slot="page-start"
  >
    <p className="flex h-9 shrink-0 items-center gap-2.5 rounded-lg border bg-popover px-3 text-sm whitespace-nowrap text-popover-foreground shadow-lg/5 not-dark:bg-clip-padding">
      <Loader
        className="text-loader in-data-alive:text-success in-data-alive:[&_circle]:animate-none"
        size="compact"
      />
      <span className="in-data-alive:hidden">
        Adding interactions<span className="max-md:hidden"> to the components</span>
      </span>
      <span className="not-in-data-alive:hidden">Interactions added</span>
    </p>
  </div>
);
