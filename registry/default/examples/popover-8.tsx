'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Form } from '@/registry/default/ui/form';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const firstParts = [
  { id: 'patch', name: 'Patch cable, 3 m', short: 'Patch cable', stock: 160 },
  { id: 'power', name: 'Power cable set', short: 'Power cable set', stock: 24 },
  { id: 'fiber', name: 'Fiber cable, 3 m', short: 'Fiber cable', stock: 40 },
];

type Part = (typeof firstParts)[number];
type EditProps = { part: Part; onSave: (stock: number) => void };
type StockFormProps = EditProps & {
  draft: number | null;
  onDraftChange: (draft: number | null) => void;
};

const StockForm = ({ part: { short, stock }, draft, onDraftChange, onSave }: StockFormProps) => {
  const changed = draft !== null && draft !== stock;

  return (
    <Form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(draft ?? stock);
      }}
    >
      <PopoverTitle className="font-medium text-sm leading-5">{short} on the shelf</PopoverTitle>
      <NumberField max={999} min={0} onValueChange={onDraftChange} value={draft}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput aria-label={`${short} on the shelf`} />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <div className="flex items-center gap-1">
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm">
          {changed ? `Was ${stock}` : 'Not changed'}
        </p>
        <PopoverClose
          onClick={() => onDraftChange(stock)}
          render={<Button size="sm" variant="ghost" />}
        >
          Cancel
        </PopoverClose>
        <Button size="sm" type="submit">
          Save
        </Button>
      </div>
    </Form>
  );
};

const PartRow = ({ part, onSave }: EditProps) => {
  const [open, setOpen] = useState(false);
  // Lives outside the popup, so only Cancel forgets the number, never a stray press.
  const [draft, setDraft] = useState<number | null>(part.stock);
  const save = (stock: number) => {
    onSave(stock);
    setDraft(stock);
    setOpen(false);
  };

  return (
    <li className="flex h-11 items-center justify-between gap-3 border-t ps-4 pe-1.5 first:border-t-0">
      <p className="font-medium text-sm leading-5">{part.name}</p>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-label={`${part.name}, ${part.stock} on the shelf, change`}
          render={
            <Button className="min-w-12 justify-end tabular-nums" size="sm" variant="ghost" />
          }
        >
          {part.stock}
        </PopoverTrigger>
        <PopoverPopup
          align="end"
          className="w-60 *:data-[slot=popover-viewport]:py-3 *:data-[slot=popover-viewport]:[--viewport-inline-padding:--spacing(3)]"
        >
          <StockForm draft={draft} onDraftChange={setDraft} onSave={save} part={part} />
        </PopoverPopup>
      </Popover>
    </li>
  );
};

export function Popover8() {
  const [parts, setParts] = useState(firstParts);
  const save = (id: string, stock: number) =>
    setParts(parts.map((part) => (part.id === id ? { ...part, stock } : part)));

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Shelf B4, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">{parts.length} parts</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {parts.map((part) => (
            <PartRow key={part.id} onSave={(stock) => save(part.id, stock)} part={part} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
