import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const facts = [
  { label: 'Model', value: 'Rack server, 1U' },
  { label: 'Memory', value: '256 GB' },
  { label: 'Disks', value: '8 of 10' },
  { label: 'Bought', value: '30 June 2025' },
  { label: 'Support until', value: '30 June 2028' },
  { label: 'Power', value: '410 W' },
];

export function DescriptionList6() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Server 2</CardTitle>
        <CardDescription>Rack A4, unit 12</CardDescription>
        <CardAction>
          <Badge variant="success">Running</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <DescriptionList layout="stacked">
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue>{value}</DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
    </Card>
  );
}
