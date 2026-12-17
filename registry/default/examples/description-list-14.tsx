import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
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

const numbers = [
  { label: 'Deliveries', value: 12 },
  { label: 'Racks built', value: 3 },
  { label: 'Tickets closed', value: 41 },
];

export function DescriptionList14() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Dublin, this week</CardTitle>
      </CardHeader>
      <CardPanel>
        <DescriptionList
          className="grid-cols-3 gap-0 *:not-first:border-s *:not-first:ps-4"
          layout="stacked"
        >
          {numbers.map(({ label, value }) => (
            <DescriptionItem className="flex-col-reverse! justify-end pe-2" key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue className="font-bold text-3xl leading-9 tabular-nums">
                {value}
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription>Until Tuesday 15 December</CardDescription>
        <Button variant="outline">Open the report</Button>
      </CardFooter>
    </Card>
  );
}
