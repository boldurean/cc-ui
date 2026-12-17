import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const facts = [
  { label: 'Place', value: 'Rack A4, unit 12' },
  { label: 'Serial number', value: 'SN-7731-0048' },
  { label: 'Spare disks', value: '18 in Leeds' },
  { label: 'Support until', value: '30 June 2028' },
];

export function DescriptionList18() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl leading-6">Server 2</CardTitle>
        <CardAction>
          <Badge variant="error">Disk 4 failed</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <DescriptionList layout="between">
          {facts.map(({ label, value }) => (
            <DescriptionItem className="py-3.5!" key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{value}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
        <Button className="mt-2 w-full" size="xl">
          Swap the disk
        </Button>
      </CardPanel>
    </Card>
  );
}
