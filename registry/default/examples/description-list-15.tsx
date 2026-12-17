import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Meter, MeterIndicator, MeterTrack, MeterValue } from '@/registry/default/ui/meter';

const levels = [
  { label: 'Space', value: 31, max: 42, words: '31 of 42 units', tight: false },
  { label: 'Power', value: 6.4, max: 7, words: '6.4 of 7 kW', tight: true },
];

export function DescriptionList15() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack A4</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList className="[--label-width:--spacing(28)]">
          {levels.map(({ label, value, max, words, tight }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>
                <Meter
                  aria-label={label}
                  className="flex-row items-center gap-3"
                  getAriaValueText={() => words}
                  max={max}
                  value={value}
                >
                  <MeterTrack className="h-1.5 min-w-8 flex-1 rounded-full">
                    <MeterIndicator className={tight ? 'bg-warning' : undefined} />
                  </MeterTrack>
                  <MeterValue className="w-26 text-end">{() => words}</MeterValue>
                </Meter>
              </DescriptionValue>
            </DescriptionItem>
          ))}
          <DescriptionItem>
            <DescriptionLabel>Temperature</DescriptionLabel>
            <DescriptionValue>22 °C</DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </CardPanel>
    </Card>
  );
}
