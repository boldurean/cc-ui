import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const parts = [
  {
    id: 'PC-204',
    name: 'Patch cable, 3 m',
    stock: '340 in stock',
    tone: 'success',
    above: 7,
    below: 8,
  },
  { id: 'SD-018', name: 'SSD, 960 GB', stock: 'Low, 18', tone: 'warning', above: 0, below: 2 },
  { id: 'RK-300', name: 'Rail kit, 1U', stock: 'None left', tone: 'error', above: 0, below: 0 },
] as const;

const slots = Array.from({ length: 8 }, (_, slot) => slot + 1);

// Eight boxes and the seven gaps between them fill the shelf at any width.
const boxSize = 'relative h-5 w-[calc((100%-1.75rem)/8)] shrink-0 border';

const Boxes = ({ count }: { count: number }) =>
  slots.slice(0, count).map((slot) => (
    <span className={`${boxSize} rounded-[1px] border-foreground/24 bg-muted`} key={slot}>
      <span className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 border border-foreground/24 border-t-0" />
    </span>
  ));

const EmptySlots = () =>
  slots.map((slot) => (
    <span className={`${boxSize} rounded-[1px] border-foreground/20 border-dashed`} key={slot} />
  ));

const Shelf = ({ above, below }: { above: number; below: number }) => (
  <div aria-hidden="true" className="pt-3">
    <div className="flex h-10 flex-col justify-end px-4">
      <div className="flex justify-center gap-1">
        <Boxes count={above} />
      </div>
      <div className="flex gap-1">{below === 0 ? <EmptySlots /> : <Boxes count={below} />}</div>
    </div>
    <div className="h-1.25 bg-foreground/24" />
  </div>
);

export function Badge23() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Shelf B4</FrameTitle>
        <p className="text-muted-foreground text-sm">Leeds</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {parts.map(({ id, name, stock, tone, above, below }) => (
            <li key={id}>
              <Shelf above={above} below={below} />
              <div className="flex items-center justify-between gap-3 px-4 py-2.5">
                <div className="min-w-0">
                  <p className="font-medium text-sm leading-5">{name}</p>
                  <p className="text-muted-foreground text-xs leading-4">{id}</p>
                </div>
                <Badge className="tabular-nums" variant={tone}>
                  {stock}
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
