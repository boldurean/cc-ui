'use client';

import { XIcon } from 'lucide-react';
import { type FormEvent, type KeyboardEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

const taken = [
  { letter: 'L', name: 'Print a label', does: 'prints a label' },
  { letter: 'M', name: 'Move a rack', does: 'moves a rack' },
];

const freeLetters = ['P', 'B', 'K'];

const ownerOf = (letter: string | null) => taken.find((shortcut) => shortcut.letter === letter);

const Keys = ({ letter }: { letter: string }) => (
  <KbdGroup>
    <Kbd>⌥</Kbd>
    <Kbd>{letter}</Kbd>
  </KbdGroup>
);

type PickProps = { letter: string | null; onPick: (letter: string | null) => void };

const Message = ({ letter }: { letter: string | null }) => {
  const owner = ownerOf(letter);
  if (owner !== undefined) {
    return (
      <FieldError match>
        ⌥ {letter} already {owner.does}. Pick a free one.
      </FieldError>
    );
  }
  return (
    <FieldDescription>
      {letter === null ? 'Hold ⌥ and press a letter.' : `⌥ ${letter} is free.`}
    </FieldDescription>
  );
};

const KeyField = ({ letter, onPick }: PickProps) => {
  const input = useRef<HTMLInputElement>(null);
  const handleKeyDown = (event: KeyboardEvent) => {
    // The code names the key by its place, because ⌥ and L types a letter of its own.
    if (!event.altKey || !event.code.startsWith('Key')) return;
    event.preventDefault();
    onPick(event.code.slice(3));
  };
  const handleClear = () => {
    onPick(null);
    input.current?.focus();
  };

  return (
    <Field invalid={ownerOf(letter) !== undefined}>
      <FieldLabel>Keys</FieldLabel>
      <InputGroup>
        {letter !== null && (
          <InputGroupAddon aria-hidden="true">
            <Keys letter={letter} />
          </InputGroupAddon>
        )}
        {/* The keycaps show the value. The text behind them is for screen readers. */}
        <InputGroupInput
          autoComplete="off"
          className="*:text-transparent selection:bg-transparent selection:text-transparent"
          inputMode="none"
          onKeyDown={handleKeyDown}
          placeholder="e.g. ⌥ P"
          ref={input}
          value={letter === null ? '' : `⌥ ${letter}`}
        />
        {letter !== null && (
          <InputGroupAddon align="inline-end">
            <Button
              aria-label="Clear the keys"
              onClick={handleClear}
              size="icon-xs"
              variant="ghost"
            >
              <XIcon aria-hidden="true" />
            </Button>
          </InputGroupAddon>
        )}
      </InputGroup>
      <div aria-live="polite" className="min-h-4">
        <Message letter={letter} />
      </div>
    </Field>
  );
};

const FreeKeys = ({ onPick }: Pick<PickProps, 'onPick'>) => (
  <div className="flex items-center gap-2">
    <p className="text-muted-foreground text-sm">Still free</p>
    {freeLetters.map((letter) => (
      <Button
        aria-label={`Pick ⌥ ${letter}`}
        className="px-0.75"
        key={letter}
        onClick={() => onPick(letter)}
        size="sm"
        variant="outline"
      >
        <Keys letter={letter} />
      </Button>
    ))}
  </div>
);

const KeyForm = ({ onUse }: { onUse: (letter: string) => void }) => {
  const [letter, setLetter] = useState<string | null>(null);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (letter !== null && ownerOf(letter) === undefined) onUse(letter);
  };

  return (
    <Form className="contents" onSubmit={handleSubmit}>
      <DialogPanel className="flex flex-col gap-4">
        <KeyField letter={letter} onPick={setLetter} />
        <FreeKeys onPick={setLetter} />
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button disabled={letter === null || ownerOf(letter) !== undefined} type="submit">
          Use this key
        </Button>
      </DialogFooter>
    </Form>
  );
};

const row = 'flex h-12 items-center gap-2 border-t ps-4 pe-2 text-sm first:border-t-0';

export function Kbd10() {
  const [open, setOpen] = useState(false);
  const [letter, setLetter] = useState<string | null>(null);
  const handleUse = (next: string) => {
    setLetter(next);
    setOpen(false);
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Your keys</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          <li className={row}>
            <p className="min-w-0 flex-1 truncate font-medium">Add a rack</p>
            <span aria-live="polite">{letter !== null && <Keys letter={letter} />}</span>
            <Dialog onOpenChange={setOpen} open={open}>
              <DialogTrigger render={<Button size="xs" variant="outline" />}>
                New key…
              </DialogTrigger>
              <DialogPopup className="sm:max-w-100" showCloseButton={false}>
                <DialogHeader>
                  <DialogTitle>New key for “Add a rack”</DialogTitle>
                </DialogHeader>
                <KeyForm onUse={handleUse} />
              </DialogPopup>
            </Dialog>
          </li>
          {taken.map(({ letter: used, name }) => (
            <li className={row} key={used}>
              <p className="min-w-0 flex-1 truncate font-medium">{name}</p>
              <span className="pe-2">
                <Keys letter={used} />
              </span>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
