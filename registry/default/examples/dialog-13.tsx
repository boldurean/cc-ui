'use client';

import { Fragment, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/registry/default/ui/otp-field';

const places = [1, 2, 3, 4, 5, 6];

export const Dialog13 = () => {
  const [code, setCode] = useState('');

  return (
    <Dialog onOpenChange={() => setCode('')}>
      <DialogTrigger render={<Button variant="outline" />}>Change bank account…</DialogTrigger>
      <DialogPopup className="sm:max-w-96" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Confirm it is you</DialogTitle>
          <DialogDescription>
            We sent a code to m•••@example.com. Changing the bank account needs it.
          </DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={(event) => event.preventDefault()}>
          <DialogPanel>
            <Field>
              <FieldLabel>Code from the email</FieldLabel>
              <OTPField length={places.length} onValueChange={setCode} size="lg" value={code}>
                {places.map((place) => (
                  <Fragment key={place}>
                    {place === 4 ? <OTPFieldSeparator /> : null}
                    <OTPFieldInput
                      aria-label={place === 1 ? undefined : `Digit ${place} of ${places.length}`}
                    />
                  </Fragment>
                ))}
              </OTPField>
              <FieldDescription className="flex items-center gap-1">
                No email?
                <Button className="h-auto! p-0! text-xs!" size="sm" variant="link">
                  Send a new code
                </Button>
              </FieldDescription>
            </Field>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button disabled={code.length < places.length} type="submit">
              Confirm
            </Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
};
