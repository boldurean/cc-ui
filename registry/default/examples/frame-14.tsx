import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const weeks = [
  { week: 44, stock: 210 },
  { week: 45, stock: 180 },
  { week: 46, stock: 420 },
  { week: 47, stock: 386 },
  { week: 48, stock: 374 },
  { week: 49, stock: 362 },
  { week: 50, stock: 351 },
  { week: 51, stock: 340 },
];

const thisWeek = 51;
const most = Math.max(...weeks.map(({ stock }) => stock));

// Rem of the tallest bar. The others follow from zero, so twice the stock is twice the height.
const tallest = 10.25;

const spoken = weeks.map(({ week, stock }) => `${stock} in week ${week}`).join(', ');

type BarProps = { week: number; stock: number; current: boolean };

const Bar = ({ week, stock, current }: BarProps) => (
  <div
    className={`flex flex-1 flex-col items-center text-xs tabular-nums ${current ? 'font-semibold' : 'text-muted-foreground'}`}
  >
    {stock}
    <div
      className={`mt-1 mb-2 w-full rounded-sm ${current ? 'bg-primary' : 'bg-input'}`}
      style={{ height: `${(stock / most) * tallest}rem` }}
    />
    {week}
  </div>
);

export function Frame14() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Patch cables in stock</FrameTitle>
        <p className="text-muted-foreground text-sm">Weeks 44–51</p>
      </FrameHeader>
      <FramePanel className="@max-sm:px-3 p-4">
        <p className="sr-only">
          Patch cables in stock: {spoken}. Week {thisWeek} is this week.
        </p>
        <div aria-hidden="true" className="flex items-end @max-sm:gap-1 gap-2">
          {weeks.map(({ week, stock }) => (
            <Bar current={week === thisWeek} key={week} stock={stock} week={week} />
          ))}
        </div>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p className="text-muted-foreground text-sm">Last delivery came in week 46</p>
      </FrameFooter>
    </Frame>
  );
}
