import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const inStock = 340;
const reserved = 12;
const source = `${inStock} in stock minus ${reserved} reserved`;

const figures = [
  { name: 'Available', value: inStock - reserved, source },
  { name: 'On its way', value: 200 },
  { name: 'Order again at', value: 100 },
];

const Sourced = ({ source: words, value }: { source: string; value: number }) => (
  <Tooltip>
    <TooltipTrigger className="cursor-help rounded-sm underline decoration-1 decoration-dotted underline-offset-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
      {value}
      <span className="sr-only">, {words}</span>
    </TooltipTrigger>
    <TooltipPopup align="start" side="bottom">
      {words}
    </TooltipPopup>
  </Tooltip>
);

export function Tooltip17() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Patch cable, 3 m</FrameTitle>
        <p className="text-muted-foreground text-sm">Leeds</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl className="grid grid-cols-3 @max-sm:grid-cols-1">
          {figures.map(({ name, source: words, value }) => (
            <div
              className="flex flex-col gap-1 border-s px-4 py-3 first:border-0 @max-sm:flex-row @max-sm:items-center @max-sm:justify-between @max-sm:border-s-0 @max-sm:border-t"
              key={name}
            >
              <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
              <dd className="font-bold text-3xl tabular-nums">
                {words === undefined ? value : <Sourced source={words} value={value} />}
              </dd>
            </div>
          ))}
        </dl>
      </FramePanel>
    </Frame>
  );
}
