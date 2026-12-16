'use client';

import { MessageSquareIcon } from 'lucide-react';
import { type FormEvent, useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Field, FieldError } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Textarea } from '@/registry/default/ui/textarea';

const firstDraft =
  'A new switch is on its way. I will fit it at 14:00, then all 48 ports have light again.';

const problemOf = (reply: string) => (reply.trim() === '' ? 'Write a few words first' : null);

const stateOf = (draft: string, sent: boolean) => {
  if (draft.trim() !== '') return 'Your draft waits here';
  return sent ? 'Michael has your reply' : '';
};

export function Drawer29() {
  const titleId = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = useState(false);
  // The draft lives outside the drawer, so a swipe never throws it away.
  const [draft, setDraft] = useState(firstDraft);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDraft('');
    setSent(true);
    setOpen(false);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer onOpenChange={setOpen} open={open}>
        <DrawerTrigger render={<Button variant="outline" />}>
          <MessageSquareIcon aria-hidden="true" />
          Reply to Michael…
        </DrawerTrigger>
        <DrawerPopup
          className="sm:mx-auto sm:max-w-90"
          initialFocus={field}
          showBar
          variant="inset"
        >
          <DrawerHeader>
            <DrawerTitle id={titleId}>Reply to Michael</DrawerTitle>
            <DrawerDescription>INC-2041, switch down in Hall 2</DrawerDescription>
          </DrawerHeader>
          <Form className="contents" onSubmit={handleSubmit}>
            <DrawerPanel>
              <Field name="reply" validate={(reply) => problemOf(String(reply))}>
                <Textarea
                  aria-labelledby={titleId}
                  className="[&_textarea]:max-h-40"
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="e.g. I will be there at 14:00"
                  ref={field}
                  value={draft}
                />
                <div className="min-h-4">
                  <FieldError />
                </div>
              </Field>
            </DrawerPanel>
            <DrawerFooter className="flex-row *:flex-1" variant="bare">
              <DrawerClose render={<Button size="lg" variant="outline" />}>
                {draft.trim() === '' ? 'Close' : 'Keep draft'}
              </DrawerClose>
              <Button size="lg" type="submit">
                Send reply
              </Button>
            </DrawerFooter>
          </Form>
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="min-h-5 text-muted-foreground text-sm">
        {stateOf(draft, sent)}
      </p>
    </div>
  );
}
