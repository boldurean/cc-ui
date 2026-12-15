import { LaptopIcon, TruckIcon, Undo2Icon, WarehouseIcon } from 'lucide-react';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const orders = [
  { id: 'shelf', name: 'Fill the shelf', note: 'Back up to the mark', Icon: WarehouseIcon },
  { id: 'starter', name: 'New starter', note: 'A laptop for floor 2', Icon: LaptopIcon },
  { id: 'site', name: 'Another site', note: 'Move stock, buy nothing', Icon: TruckIcon },
  { id: 'back', name: 'Send back', note: 'To the supplier', Icon: Undo2Icon },
];

export function RadioGroup13() {
  return (
    <div className="flex w-full max-w-82 flex-col gap-2">
      <p className="font-medium text-sm leading-5" id="order-type">
        What is this order for?
      </p>
      <RadioGroup
        aria-labelledby="order-type"
        className="grid grid-cols-2 gap-2"
        defaultValue="starter"
      >
        {orders.map(({ id, name, note, Icon }) => (
          <Label
            className="group min-h-35.5 flex-col items-stretch justify-between rounded-xl border border-input bg-background p-3.5 has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary"
            key={id}
          >
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center justify-between gap-1 text-sm leading-5">
                {name}
                <Radio value={id} />
              </span>
              <span className="font-normal text-muted-foreground text-xs leading-4">{note}</span>
            </span>
            <Icon
              aria-hidden="true"
              className="size-8 text-muted-foreground/80 group-has-data-checked:text-primary"
              strokeWidth={1.25}
            />
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
}
