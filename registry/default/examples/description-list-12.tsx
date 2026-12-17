import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionNote,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const answers = [
  { label: 'What', value: '2 rack servers, 1U', note: 'With 2 rail kits' },
  { label: 'Where', value: 'Dublin, Hall 1', note: 'Gate 2, open until 17:00' },
  { label: 'Who pays', value: 'Site budget', note: '€41,200 is left' },
];

export function DescriptionList12() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Is everything right?</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          {answers.map(({ label, value, note }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue
                action={
                  <Button
                    aria-label={`Change ${label.toLowerCase()}`}
                    className="-me-2"
                    size="sm"
                    variant="ghost"
                  >
                    Change
                  </Button>
                }
              >
                {value}
                <DescriptionNote>{note}</DescriptionNote>
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
      <CardFooter className="justify-between">
        <Button variant="outline">Back</Button>
        <Button>Send the order</Button>
      </CardFooter>
    </Card>
  );
}
