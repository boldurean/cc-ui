import { Badge } from '@/registry/default/ui/badge';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const groups = [
  {
    name: 'Device',
    facts: [
      { label: 'Model', value: 'Core switch, 48 ports' },
      { label: 'Serial number', value: 'SN-5110-0932' },
    ],
  },
  {
    name: 'Network',
    facts: [
      { label: 'Address', value: '10.4.0.1' },
      { label: 'Ports in use', value: '31 of 48' },
    ],
  },
  {
    name: 'Support',
    facts: [
      { label: 'From', value: 'Northlink' },
      { label: 'Until', value: '31 December 2027' },
    ],
  },
];

export function DescriptionList13() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Core switch 1</CardTitle>
        <CardAction>
          <Badge variant="success">Running</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 pb-2.5">
        {groups.map(({ name, facts }) => (
          <section key={name}>
            <h3 className="font-semibold text-sm">{name}</h3>
            <DescriptionList>
              {facts.map(({ label, value }) => (
                <DescriptionItem className="py-2!" key={label}>
                  <DescriptionLabel>{label}</DescriptionLabel>
                  <DescriptionValue>{value}</DescriptionValue>
                </DescriptionItem>
              ))}
            </DescriptionList>
          </section>
        ))}
      </CardPanel>
    </Card>
  );
}
