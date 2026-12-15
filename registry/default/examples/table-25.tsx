import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const orders = [
  {
    id: 'PO-48213',
    supplier: 'Hartmann',
    total: '€1,140',
    state: 'On its way',
    tone: 'info',
  },
  {
    id: 'PO-48212',
    supplier: 'Northlink',
    total: '€285',
    state: 'Waits for you',
    tone: 'warning',
  },
] as const;

export function Table25() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Orders</FrameTitle>
        <p className="text-muted-foreground text-sm">{orders.length} open</p>
      </FrameHeader>
      <ul className="flex flex-col gap-1">
        {orders.map(({ id, supplier, total, state, tone }) => (
          <li key={id}>
            <FramePanel className="px-4 py-3">
              <p className="flex justify-between font-medium text-sm tabular-nums">
                <span>{id}</span>
                <span>{total}</span>
              </p>
              <p className="mt-1.5 flex items-center justify-between text-muted-foreground text-sm">
                <span>{supplier}</span>
                <Badge variant={tone}>{state}</Badge>
              </p>
            </FramePanel>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
