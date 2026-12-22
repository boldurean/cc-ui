'use client';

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
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { PasswordField } from '@/registry/default/ui/password-field';

const codes = ['7K2M-Q9XD', '4RTB-81LC', 'W6NH-3ZPA', '92VF-KD5E', 'JX38-7MGT', 'C5YQ-R24S'];

const Codes = ({ shown }: { shown: boolean }) => (
  <ul aria-label="Recovery codes" className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-sm">
    {codes.map((code, place) => (
      <li key={code}>
        {shown ? (
          code
        ) : (
          <>
            <span aria-hidden="true">••••-••••</span>
            <span className="sr-only">Code {place + 1}, hidden</span>
          </>
        )}
      </li>
    ))}
  </ul>
);

type AskDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRight: () => void;
};

const AskDialog = ({ open, onOpenChange, onRight }: AskDialogProps) => (
  <Dialog onOpenChange={onOpenChange} open={open}>
    <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
      <Form className="contents" onFormSubmit={onRight}>
        <DialogHeader>
          <DialogTitle>Is it really you?</DialogTitle>
          <DialogDescription>Then you see the recovery codes.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <Field name="password">
            <FieldLabel>Password</FieldLabel>
            <PasswordField required />
            <FieldError>Type your password</FieldError>
          </Field>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <Button type="submit">Show codes</Button>
        </DialogFooter>
      </Form>
    </DialogPopup>
  </Dialog>
);

export function PasswordField16() {
  const [shown, setShown] = useState(false);
  const [asking, setAsking] = useState(false);

  const show = () => {
    setAsking(false);
    setShown(true);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Recovery codes</CardTitle>
        <CardDescription>For the day your phone is not with you</CardDescription>
      </CardHeader>
      <CardPanel>
        <Codes shown={shown} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {shown ? 'Each one works once' : 'Hidden'}
        </CardDescription>
        {/* One button for both, so the focus has a place to come back to. */}
        <Button
          aria-haspopup={shown ? undefined : 'dialog'}
          onClick={() => (shown ? setShown(false) : setAsking(true))}
          variant="outline"
        >
          {shown ? 'Hide codes' : 'Show codes…'}
        </Button>
        <AskDialog onOpenChange={setAsking} onRight={show} open={asking} />
      </CardFooter>
    </Card>
  );
}
