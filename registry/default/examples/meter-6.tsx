import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const free = { name: 'Free', count: 210, color: 'bg-primary' };

const held = [
  { name: 'Reserved', count: 90, color: 'bg-azure-500' },
  { name: 'To check', count: 40, color: 'bg-warning' },
];

const parts = [free, ...held];
const total = parts.reduce((sum, { count }) => sum + count, 0);

export function Meter6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Patch cable, 3 m</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">
          {total} in stock
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3.5">
        <Meter
          aria-label="Free patch cables"
          aria-valuetext={`${free.count} of ${total}`}
          max={total}
          value={free.count}
        >
          <MeterTrack className="flex h-2.5 gap-0.75 bg-transparent">
            <MeterIndicator className={`shrink-0 rounded-full ${free.color}`} />
            {held.map(({ name, count, color }) => (
              <span
                className={`basis-0 rounded-full ${color}`}
                key={name}
                style={{ flexGrow: count }}
              />
            ))}
          </MeterTrack>
        </Meter>
        <dl className="grid grid-cols-3 gap-2">
          {parts.map(({ name, count, color }) => (
            <div className="flex flex-col gap-0.5" key={name}>
              <dt className="flex items-center gap-1.5 text-muted-foreground text-xs">
                <span aria-hidden="true" className={`size-2 rounded-full ${color}`} />
                {name}
              </dt>
              <dd className="font-semibold leading-5 tabular-nums">{count}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
