'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  Dialog,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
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

const names = ['Place', 'Power', 'Check'];
const halls = ['Dublin, Hall 1', 'Dublin, Hall 2'];
const feeds = ['One feed', 'Two feeds, so one may fail'];

const firstRack = { name: 'C4', hall: 'Dublin, Hall 2', feed: 'Two feeds, so one may fail' };

type Rack = typeof firstRack;
type PartProps = { rack: Rack; change: (changes: Partial<Rack>) => void };

const Place = ({ rack, change }: PartProps) => (
  <div className="grid gap-4 sm:grid-cols-2">
    <Field>
      <FieldLabel>Name of the rack</FieldLabel>
      <Input onValueChange={(name) => change({ name })} required value={rack.name} />
      <FieldError match="valueMissing">Write the name on its door</FieldError>
    </Field>
    <Field>
      <FieldLabel>Hall</FieldLabel>
      <Select onValueChange={(hall) => hall && change({ hall })} value={rack.hall}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {halls.map((hall) => (
            <SelectItem key={hall} value={hall}>
              {hall}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </Field>
  </div>
);

const Power = ({ rack, change }: PartProps) => (
  <RadioGroup
    aria-label="Power"
    onValueChange={(feed) => change({ feed: String(feed) })}
    value={rack.feed}
  >
    {feeds.map((feed) => (
      <Label key={feed}>
        <Radio value={feed} />
        {feed}
      </Label>
    ))}
  </RadioGroup>
);

const Check = ({ rack }: PartProps) => (
  <DescriptionList>
    <DescriptionItem>
      <DescriptionLabel>Place</DescriptionLabel>
      <DescriptionValue>
        Rack {rack.name} in {rack.hall}
      </DescriptionValue>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionLabel>Power</DescriptionLabel>
      <DescriptionValue>{rack.feed}</DescriptionValue>
    </DescriptionItem>
  </DescriptionList>
);

type AddRackProps = PartProps & {
  steps: ReturnType<typeof useSteps>;
  onCancel: () => void;
  onDone: () => void;
};

const AddRack = ({ steps: { step, reached, goTo }, onCancel, onDone, ...part }: AddRackProps) => {
  const isLast = step === names.length;

  return (
    <Form className="contents" onFormSubmit={isLast ? onDone : () => goTo(step + 1)}>
      <DialogHeader className="gap-3">
        <DialogTitle>Add a rack</DialogTitle>
        <Stepper
          aria-label="Add a rack"
          canOpen={(one) => one < step}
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
      </DialogHeader>
      <DialogPanel className="min-h-28">
        {step === 1 && <Place {...part} />}
        {step === 2 && <Power {...part} />}
        {step === 3 && <Check {...part} />}
      </DialogPanel>
      <DialogFooter>
        <StepperStatus className="me-auto self-center ps-3 max-sm:sr-only">
          Step {step} of {names.length}
        </StepperStatus>
        <Button onClick={step === 1 ? onCancel : () => goTo(step - 1)} variant="ghost">
          {step === 1 ? 'Cancel' : 'Back'}
        </Button>
        <Button type="submit">{isLast ? 'Add rack' : 'Continue'}</Button>
      </DialogFooter>
    </Form>
  );
};

export function Stepper16() {
  const steps = useSteps();
  const [isOpen, setIsOpen] = useState(false);
  const [rack, setRack] = useState(firstRack);
  const startOver = () => {
    setIsOpen(false);
    setRack(firstRack);
    steps.restart();
  };

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Add a rack…</DialogTrigger>
      <DialogPopup className="sm:max-w-lg">
        <AddRack
          change={(changes) => setRack({ ...rack, ...changes })}
          onCancel={startOver}
          onDone={startOver}
          rack={rack}
          steps={steps}
        />
      </DialogPopup>
    </Dialog>
  );
}
