import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

export function Meter5() {
  return (
    <Meter className="max-w-82" locale="en" value={62}>
      <div className="flex items-center justify-between gap-4">
        <MeterLabel>Rack power</MeterLabel>
        <MeterValue className="text-muted-foreground" />
      </div>
      <MeterTrack className="rounded-full">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
  );
}
