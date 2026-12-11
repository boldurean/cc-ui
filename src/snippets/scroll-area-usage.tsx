import { ScrollArea } from '@/registry/default/ui/scroll-area';

type OrderLinesProps = { lines: readonly { id: string; name: string }[] };

export const OrderLines = ({ lines }: OrderLinesProps) => (
  <ScrollArea className="h-64 rounded-lg border" scrollFade>
    <ul className="flex flex-col gap-1 p-4 text-sm">
      {lines.map(({ id, name }) => (
        <li key={id}>{name}</li>
      ))}
    </ul>
  </ScrollArea>
);
