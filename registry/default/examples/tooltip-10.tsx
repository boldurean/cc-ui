import { Card, CardDescription, CardHeader, CardPanel } from '@/registry/default/ui/card';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

// The working days of December so far.
const days = [
  { day: 1, pieces: 1184 },
  { day: 2, pieces: 1239 },
  { day: 3, pieces: 1101 },
  { day: 4, pieces: 1308 },
  { day: 7, pieces: 1198 },
  { day: 8, pieces: 1267 },
  { day: 9, pieces: 1156 },
  { day: 10, pieces: 1322 },
  { day: 11, pieces: 1088 },
  { day: 14, pieces: 1211 },
  { day: 15, pieces: 344 },
];

const today = 15;
const total = days.reduce((sum, { pieces }) => sum + pieces, 0);
const most = Math.max(...days.map(({ pieces }) => pieces));
const short = `${(total / 1000).toFixed(1)}k`;
const exact = `${total.toLocaleString('en')} pieces`;

const Bars = () => (
  <div aria-hidden="true" className="flex h-24 items-end gap-1.5">
    {days.map(({ day, pieces }) => (
      <span
        className={`flex-1 rounded-sm ${day === today ? 'bg-primary' : 'bg-foreground/10'}`}
        key={day}
        style={{ height: `${(pieces / most) * 100}%` }}
      />
    ))}
  </div>
);

export function Tooltip10() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardDescription>Pieces moved in December</CardDescription>
        <Tooltip>
          <TooltipTrigger className="w-fit cursor-default rounded-md font-bold text-4xl tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
            {short}
            <span className="sr-only">, {exact}</span>
          </TooltipTrigger>
          <TooltipPopup side="right" sideOffset={8}>
            {exact}
          </TooltipPopup>
        </Tooltip>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2">
        <Bars />
        <p className="flex justify-between text-xs">
          <span className="text-muted-foreground">1 December</span>
          <span className="font-medium">Today</span>
        </p>
      </CardPanel>
    </Card>
  );
}
