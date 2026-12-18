'use client';

import { CameraIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const bays = ['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4'];

const Head = ({ title, note }: { title: string; note?: string }) => (
  <StepperTrigger>
    <StepperMarker />
    <StepperContent>
      <StepperTitle>{title}</StepperTitle>
      <StepperNote>{note}</StepperNote>
    </StepperContent>
  </StepperTrigger>
);

export function Stepper9() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [bay, setBay] = useState('Bay 3');
  const [hasPhoto, setHasPhoto] = useState(false);
  const isSent = step > 3;
  const goOnWith = (photo: boolean) => {
    setHasPhoto(photo);
    goTo(3);
  };
  const photo = reached < 3 ? 'Optional' : hasPhoto ? 'One photo' : 'No photo';

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Report a broken disk</CardTitle>
        <CardDescription>Server DB-02, rack A4</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Report a broken disk"
          canOpen={isSent ? () => false : undefined}
          onValueChange={goTo}
          orientation="vertical"
          reached={reached}
          value={step}
        >
          <StepperItem step={1}>
            <Head note={step > 1 ? bay : undefined} title="Which disk" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <RadioGroup
                aria-label="Which disk"
                className="grid grid-cols-2 gap-x-6"
                onValueChange={(next) => setBay(String(next))}
                value={bay}
              >
                {bays.map((name) => (
                  <Label key={name}>
                    <Radio value={name} />
                    {name}
                  </Label>
                ))}
              </RadioGroup>
              <Button onClick={() => goTo(Math.max(reached, 2))}>Continue</Button>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={2}>
            <Head note={photo} title="A photo of the light" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => goOnWith(true)} variant="outline">
                  <CameraIcon aria-hidden="true" />
                  Take a photo
                </Button>
                <Button onClick={() => goOnWith(false)} variant="ghost">
                  Skip
                </Button>
              </div>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={3}>
            <Head title="Send" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <p className="text-sm">
                {bay} of DB-02{hasPhoto ? ', with one photo' : ''}
              </p>
              <Button onClick={() => goTo(4)}>Send report</Button>
            </StepperPanel>
          </StepperItem>
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isSent ? 'Sent to the service desk' : 'Goes to the service desk'}
        </CardDescription>
        {isSent && (
          <Button onClick={restart} variant="outline">
            Report another one
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
