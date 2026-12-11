import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

export const WarehouseSpace = () => (
  <Meter value={64}>
    <div className="flex items-center justify-between gap-2">
      <MeterLabel>Warehouse space</MeterLabel>
      <MeterValue />
    </div>
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>
);
