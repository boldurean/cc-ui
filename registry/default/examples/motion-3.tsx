'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useStepMotion } from '@/registry/default/lib/motion';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

const steps = [
  { title: 'What do you need?', next: 'Continue', fields: ['Device', 'Extras'] },
  { title: 'Where does it go?', next: 'Continue', fields: ['Site', 'Floor', 'Desk', 'Person'] },
  { title: 'Is there a hurry?', next: 'Send order', fields: ['Day'] },
];

const firstAnswers: Record<string, string> = {
  Day: 'Thursday, 7 January',
  Desk: '24',
  Device: 'Laptop, 14 inch',
  Extras: 'Docking station',
  Floor: '2',
  Person: 'Tim Collins',
  Site: 'Leeds',
};

export function Motion3() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const { content, frame, presence, slide } = useStepMotion(step);
  const [answers, setAnswers] = useState(firstAnswers);
  const { title, next, fields } = steps.at(step - 1) ?? { title: '', next: '', fields: [] };
  const isLast = step === steps.length;

  const open = (nextOpen: boolean) => {
    setIsOpen(nextOpen);
    if (nextOpen) setStep(1);
  };

  return (
    <Dialog onOpenChange={open} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Order a laptop</DialogTrigger>
      <DialogPopup className="max-w-md">
        <DialogHeader>
          <DialogTitle>Order a laptop</DialogTitle>
          <DialogDescription aria-live="polite">
            Step {step} of {steps.length}
          </DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <motion.div {...frame}>
            <div {...content}>
              <AnimatePresence {...presence}>
                <motion.div key={step} {...slide}>
                  <fieldset className="flex flex-col gap-4">
                    <legend className="mb-4 font-medium">{title}</legend>
                    {fields.map((name) => (
                      <Field key={name}>
                        <FieldLabel>{name}</FieldLabel>
                        <Input
                          onChange={({ target }) =>
                            setAnswers({ ...answers, [name]: target.value })
                          }
                          value={answers[name]}
                        />
                      </Field>
                    ))}
                  </fieldset>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </DialogPanel>
        <DialogFooter>
          <Button
            disabled={step === 1}
            focusableWhenDisabled
            onClick={() => setStep(step - 1)}
            variant="outline"
          >
            Back
          </Button>
          <Button onClick={() => (isLast ? setIsOpen(false) : setStep(step + 1))}>{next}</Button>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
