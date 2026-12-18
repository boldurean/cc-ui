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
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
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
      <Input onChange={({ target }) => change({ name: target.value })} value={rack.name} />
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

const AddRack = ({ onDone }: { onDone: () => void }) => {
  const { step, reached, goTo } = useSteps();
  const [rack, setRack] = useState(firstRack);
  const shared = {
    change: (changes: Partial<Rack>) => setRack({ ...rack, ...changes }),
    rack,
  };
  const isLast = step === names.length;

  return (
    <>
      <DialogHeader className="gap-3">
        <DialogTitle>Add a rack</DialogTitle>
        <Stepper aria-label="Add a rack" onValueChange={goTo} reached={reached} value={step}>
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
        {step === 1 && <Place {...shared} />}
        {step === 2 && <Power {...shared} />}
        {step === 3 && <Check {...shared} />}
      </DialogPanel>
      <DialogFooter>
        <StepperStatus className="me-auto self-center ps-3 max-sm:sr-only">
          Step {step} of {names.length}
        </StepperStatus>
        {step === 1 ? (
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        ) : (
          <Button onClick={() => goTo(step - 1)} variant="ghost">
            Back
          </Button>
        )}
        <Button disabled={rack.name === ''} onClick={isLast ? onDone : () => goTo(step + 1)}>
          {isLast ? 'Add rack' : 'Continue'}
        </Button>
      </DialogFooter>
    </>
  );
};

export function Stepper16() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Add a rack…</DialogTrigger>
      <DialogPopup className="sm:max-w-lg" showCloseButton={false}>
        <AddRack onDone={() => setIsOpen(false)} />
      </DialogPopup>
    </Dialog>
  );
}
