'use client';

import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const orders = { onTime: 188, total: 200, target: 95 };
const share = (orders.onTime * 100) / orders.total;

export function Meter15() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Orders on time</CardTitle>
        <CardAction className="font-bold text-xl tabular-nums">{share}%</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        <div className="relative">
          <Meter
            aria-label="Orders on time"
            getAriaValueText={() => `${share}%, the target is ${orders.target}%`}
            value={share}
          >
            <MeterTrack className="h-2.5 rounded-full">
              <MeterIndicator className="rounded-full bg-warning" />
            </MeterTrack>
          </Meter>
          <span
            aria-hidden="true"
            className="absolute -top-1.25 h-5 w-0.5 -translate-x-1/2 rounded-full bg-foreground"
            style={{ left: `${orders.target}%` }}
          />
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-muted-foreground text-sm tabular-nums">
            {orders.onTime} of {orders.total}, two more to reach it
          </p>
          <p className="shrink-0 font-medium text-xs tabular-nums">Target {orders.target}%</p>
        </div>
      </CardPanel>
    </Card>
  );
}
