'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogCreateHandle,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldCard, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

// The handle links a trigger to a dialog that lives elsewhere in the tree.
const inviteDialog = DialogCreateHandle();

export const Dialog7 = () => (
  <>
    <DialogTrigger handle={inviteDialog} render={<Button variant="outline" />}>
      Invite people…
    </DialogTrigger>

    <Dialog handle={inviteDialog}>
      <DialogPopup className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Invite people</DialogTitle>
          <DialogDescription>They get an email with a link to this workspace.</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={(event) => event.preventDefault()}>
          <DialogPanel>
            <FieldCard>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input placeholder="name@example.com" type="email" />
              </Field>
            </FieldCard>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Send invite</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  </>
);
