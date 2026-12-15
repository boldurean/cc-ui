import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const ways = [
  {
    id: 'truck',
    name: 'Our own truck',
    note: 'Thursday, with two other orders',
    price: 'Free',
  },
  { id: 'courier', name: 'Express courier', note: 'Tomorrow before noon', price: '€38' },
];

export function Card17() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="shipping">How should it ship?</CardTitle>
      </CardHeader>
      <CardPanel className="px-3 pb-3">
        <RadioGroup aria-labelledby="shipping" className="gap-2" defaultValue="truck">
          {ways.map(({ id, name, note, price }) => (
            <Label
              className="items-start gap-2.5 rounded-lg border border-input p-3 text-foreground has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary"
              key={id}
            >
              <Radio className="mt-0.5" value={id} />
              <span className="flex flex-1 flex-col gap-0.5">
                {name}
                <span className="font-normal text-muted-foreground text-xs">{note}</span>
              </span>
              <span>{price}</span>
            </Label>
          ))}
        </RadioGroup>
      </CardPanel>
    </Card>
  );
}
