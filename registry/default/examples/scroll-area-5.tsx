import { ScrollArea } from '@/registry/default/ui/scroll-area';

const items = Array.from({ length: 20 }, (_, index) => `Item ${index + 1}`);

export function ScrollArea5() {
  return (
    <ScrollArea
      className="max-w-96 rounded-lg border"
      overscrollContain
      scrollbarGutter
      viewportProps={{ 'aria-label': 'Items', role: 'region' }}
    >
      <div className="flex w-max gap-4 p-4">
        {items.map((item) => (
          <div
            className="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-muted"
            key={item}
          >
            <span className="font-medium text-sm">{item}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
