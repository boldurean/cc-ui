import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterTrack } from '@/registry/default/ui/meter';

const budget = { spent: 1300, total: 2000, tick: 50 };

const ticks = Array.from({ length: budget.total / budget.tick }, (_, tick) => tick + 1);
const spentTicks = budget.spent / budget.tick;
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

export function Meter8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Repair budget</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">
          {euros(budget.total - budget.spent)} left
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        <Meter
          aria-label="Repair budget spent"
          aria-valuetext={`${euros(budget.spent)} of ${euros(budget.total)}`}
          max={budget.total}
          value={budget.spent}
        >
          <MeterTrack className="flex h-7 justify-between bg-transparent">
            {ticks.map((tick) => (
              <span
                className={`w-0.75 rounded-full ${tick <= spentTicks ? 'bg-primary' : 'bg-foreground/10'}`}
                key={tick}
              />
            ))}
          </MeterTrack>
        </Meter>
        <p className="flex flex-wrap justify-between gap-x-4 text-muted-foreground text-sm">
          <span>
            {euros(budget.spent)} of {euros(budget.total)}
          </span>
          <span>One tick is {euros(budget.tick)}</span>
        </p>
      </CardPanel>
    </Card>
  );
}
