import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

const scores = [
  { name: 'On time', value: 96, color: 'bg-success' },
  { name: 'Complete', value: 99, color: 'bg-success' },
  { name: 'Undamaged', value: 81, color: 'bg-warning' },
];

export function Card11() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader className="flex items-center gap-3">
        <Avatar className="rounded-lg [--avatar-size:--spacing(9)]">
          <AvatarFallback className="bg-muted font-semibold">H</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-sm">Hartmann</CardTitle>
          <CardDescription className="text-xs">214 orders this year</CardDescription>
        </div>
        <p className="font-bold text-2xl tabular-nums">
          4.8<span className="sr-only"> out of 5</span>
        </p>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        {scores.map(({ name, value, color }) => (
          <Meter
            className="grid grid-cols-[5.5rem_1fr_2.25rem] items-center gap-2.5"
            key={name}
            value={value}
          >
            <MeterLabel className="font-normal text-muted-foreground">{name}</MeterLabel>
            <MeterTrack className="h-1.5 rounded-full">
              <MeterIndicator className={`rounded-full ${color}`} />
            </MeterTrack>
            <MeterValue className="text-end font-medium" />
          </Meter>
        ))}
      </CardPanel>
    </Card>
  );
}
