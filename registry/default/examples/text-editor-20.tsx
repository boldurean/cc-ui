'use client';

import { useState } from 'react';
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
import {
  TextEditor,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
  useWritten,
} from '@/registry/default/ui/text-editor';

const Reason = ({ onSend }: { onSend: () => void }) => {
  const reason = useTextEditor({
    label: 'Reason',
    placeholder: 'What should Fergal change?',
    autofocus: true,
  });
  const { isEmpty } = useWritten(reason);

  return (
    <>
      <DialogPanel>
        <TextEditor state={reason}>
          <TextEditorTools>
            <TextEditorTool tool="bold" />
            <TextEditorTool tool="list" />
            <TextEditorLink />
          </TextEditorTools>
          <TextEditorWords />
        </TextEditor>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button disabled={isEmpty} onClick={onSend}>
          Send it back
        </Button>
      </DialogFooter>
    </>
  );
};

export function TextEditor20() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Send PO-48224 back…</DialogTrigger>
      <DialogPopup className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Send PO-48224 back</DialogTitle>
          <DialogDescription>Fergal Coffey gets it with your words.</DialogDescription>
        </DialogHeader>
        <Reason onSend={() => setIsOpen(false)} />
      </DialogPopup>
    </Dialog>
  );
}
