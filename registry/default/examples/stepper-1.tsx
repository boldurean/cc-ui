'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFrame, CardFrameFooter, CardPanel } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const names = ['Device', 'Person', 'Delivery', 'Check'];

const firstOrder = {
  Device: 'Laptop, 14 inch',
  Person: 'Anton Klymko',
  Desk: 'Floor 2, desk 14',
  Day: 'Thursday, 17 December',
};

type Order = typeof firstOrder;
type Fact = keyof Order;
type PartProps = { order: Order; change: (fact: Fact, value: string) => void };

const choices = {
  Device: ['Laptop, 14 inch', 'Laptop and docking station'],
  Person: ['Anton Klymko', 'Fergal Coffey', 'Tim Collins'],
  Day: ['Thursday, 17 December', 'Friday, 18 December', 'Monday, 21 December'],
};

type ChoiceProps = PartProps & { fact: keyof typeof choices };

const Choice = ({ fact, order, change }: ChoiceProps) => (
  <Field>
    <FieldLabel>{fact}</FieldLabel>
    <Select onValueChange={(value) => change(fact, value ?? order[fact])} value={order[fact]}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {choices[fact].map((choice) => (
          <SelectItem key={choice} value={choice}>
            {choice}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const Delivery = (props: PartProps) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <Field>
      <FieldLabel>Desk</FieldLabel>
      <Input
        onChange={({ target }) => props.change('Desk', target.value)}
        value={props.order.Desk}
      />
    </Field>
    <Choice fact="Day" {...props} />
  </div>
);

const Check = ({ order }: PartProps) => (
  <DescriptionList>
    {Object.entries(order).map(([fact, value]) => (
      <DescriptionItem key={fact}>
        <DescriptionLabel>{fact}</DescriptionLabel>
        <DescriptionValue>{value}</DescriptionValue>
      </DescriptionItem>
    ))}
  </DescriptionList>
);

export function Stepper1() {
  const { step, reached, goTo, restart } = useSteps(3);
  const [order, setOrder] = useState(firstOrder);
  const change = (fact: Fact, value: string) => setOrder({ ...order, [fact]: value });
  const shared = { change, order };
  const isOrdered = step > names.length;

  return (
    <CardFrame className="w-full max-w-lg">
      <Stepper
        aria-label="Order a laptop"
        canOpen={isOrdered ? () => false : undefined}
        className="px-3 py-2.5"
        onValueChange={goTo}
        reached={reached}
        value={step}
      >
        {names.map((name, index) => (
          <StepperItem key={name} step={index + 1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperTitle>{name}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      <StepperStatus className="sr-only">
        {isOrdered ? 'Ordered' : `Step ${step} of ${names.length}`}
      </StepperStatus>
      <Card>
        <CardPanel>
          {step === 1 && <Choice fact="Device" {...shared} />}
          {step === 2 && <Choice fact="Person" {...shared} />}
          {step === 3 && <Delivery {...shared} />}
          {step === 4 && <Check {...shared} />}
          {isOrdered && <p className="text-sm">Ordered. The laptop comes on {order.Day}.</p>}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex gap-2 px-1 pt-2 pb-1">
        {step > 1 && !isOrdered && (
          <Button onClick={() => goTo(step - 1)} variant="ghost">
            Back
          </Button>
        )}
        <Button className="ms-auto" onClick={() => (isOrdered ? restart() : goTo(step + 1))}>
          {isOrdered ? 'Order another one' : step === names.length ? 'Order' : 'Continue'}
        </Button>
      </CardFrameFooter>
    </CardFrame>
  );
}
