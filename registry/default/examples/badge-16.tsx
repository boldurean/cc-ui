import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const states = [
  { name: 'Draft', tone: 'secondary', meaning: 'Only you see it', orders: 2 },
  { name: 'Needs a yes', tone: 'warning', meaning: 'Fergal has to approve it', orders: 3 },
  { name: 'Ordered', tone: 'secondary', meaning: 'The supplier packs it', orders: 5 },
  { name: 'On its way', tone: 'info', meaning: 'A truck has it', orders: 5 },
  { name: 'Received', tone: 'success', meaning: 'Counted and on the shelf', orders: 26 },
  { name: 'Canceled', tone: 'error', meaning: 'Stopped, and nothing to pay', orders: 1 },
] as const;

const total = states.reduce((sum, { orders }) => sum + orders, 0);

export function Badge16() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Orders in December</FrameTitle>
        <p className="font-semibold text-sm tabular-nums">
          {total}
          <span className="sr-only"> orders</span>
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ol className="text-sm">
          {states.map(({ name, tone, meaning, orders }) => (
            <li className="flex items-center gap-3 border-t px-4 py-2 first:border-t-0" key={name}>
              <span className="w-23 shrink-0">
                <Badge variant={tone}>{name}</Badge>
              </span>
              <span className="min-w-0 flex-1 text-muted-foreground">{meaning}</span>
              <span className="tabular-nums">
                {orders}
                <span className="sr-only"> {orders === 1 ? 'order' : 'orders'}</span>
              </span>
            </li>
          ))}
        </ol>
      </FramePanel>
    </Frame>
  );
}
