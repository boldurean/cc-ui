import { CalendarIcon } from 'lucide-react';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const rack = { used: 1056, total: 1200, perDay: 36 };

const share = Math.round((rack.used / rack.total) * 100);
const daysLeft = Math.ceil((rack.total - rack.used) / rack.perDay);
const days = Array.from({ length: daysLeft }, (_, day) => day + 1);
const units = (count: number) => count.toLocaleString('en');

export function Meter7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rack space, Dublin</CardTitle>
        <CardAction className="font-semibold text-sm tabular-nums">{share}%</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        <Meter
          aria-label="Rack space used in Dublin"
          locale="en"
          max={rack.total}
          value={rack.used}
        >
          <MeterTrack className="flex h-2.5 gap-0.5 bg-transparent">
            <MeterIndicator className="shrink-0 rounded-full" />
            {days.map((day) => (
              <span className="flex-1 rounded-full bg-primary/20" key={day} />
            ))}
          </MeterTrack>
        </Meter>
        <p className="flex flex-wrap justify-between gap-x-4 text-muted-foreground text-sm">
          <span>
            {units(rack.used)} of {units(rack.total)} units
          </span>
          <span>{rack.perDay} more each day</span>
        </p>
      </CardPanel>
      <CardFooter>
        <CardDescription className="flex items-start gap-2">
          <CalendarIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          Full in {daysLeft} working days, on 21 December
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
