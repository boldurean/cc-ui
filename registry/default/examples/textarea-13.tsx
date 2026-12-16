'use client';

import { BoldIcon, ItalicIcon, LinkIcon, ListIcon } from 'lucide-react';
import { type ReactElement, type SyntheticEvent, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { InputGroup, InputGroupAddon, InputGroupTextarea } from '@/registry/default/ui/input-group';
import { Toggle } from '@/registry/default/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

// The text, and where the picked words start and end in it.
type Note = { text: string; start: number; end: number };

const firstText = `**Before 7:00**
- Open gate 4 for Tim
- Swap the broken disk in rack C2
- Count the fiber cables on shelf B4 again`;

const bullet = '- ';
const address = 'https://';

// Picking the signs together with the words counts as picking the words.
const withoutSigns = ({ text, start, end }: Note, sign: string): Note => {
  const words = text.slice(start, end);
  const signed = words.length >= sign.length * 2 && words.startsWith(sign) && words.endsWith(sign);
  return signed
    ? { text, start: start + sign.length, end: end - sign.length }
    : { text, start, end };
};

const isWrapped = (note: Note, sign: string) => {
  const { text, start, end } = withoutSigns(note, sign);
  return text.slice(0, start).endsWith(sign) && text.slice(end).startsWith(sign);
};

const toggleWrap = (note: Note, sign: string): Note => {
  const { text, start, end } = withoutSigns(note, sign);
  const { length } = sign;
  const words = text.slice(start, end);
  return isWrapped(note, sign)
    ? {
        text: `${text.slice(0, start - length)}${words}${text.slice(end + length)}`,
        start: start - length,
        end: end - length,
      }
    : {
        text: `${text.slice(0, start)}${sign}${words}${sign}${text.slice(end)}`,
        start: start + length,
        end: end + length,
      };
};

// A list works on whole lines, so the pick grows to the start and the end of its lines.
const pickedLines = ({ text, start, end }: Note) => {
  const from = text.slice(0, start).lastIndexOf('\n') + 1;
  const to = end + (text.slice(end).split('\n').at(0) ?? '').length;
  return { from, to, lines: text.slice(from, to).split('\n') };
};

const isList = (note: Note) => pickedLines(note).lines.every((line) => line.startsWith(bullet));

const toggleList = (note: Note): Note => {
  const { from, to, lines } = pickedLines(note);
  const plain = lines.map((line) => (line.startsWith(bullet) ? line.slice(bullet.length) : line));
  const next = (isList(note) ? plain : plain.map((line) => `${bullet}${line}`)).join('\n');
  const end = from + next.length;
  return {
    text: `${note.text.slice(0, from)}${next}${note.text.slice(to)}`,
    start: note.start === note.end ? end : from,
    end,
  };
};

// The new link leaves its address picked, ready to type over.
const addLink = ({ text, start, end }: Note): Note => {
  const opening = `[${text.slice(start, end)}](`;
  const from = start + opening.length;
  return {
    text: `${text.slice(0, start)}${opening}${address})${text.slice(end)}`,
    start: from,
    end: from + address.length,
  };
};

const tools = {
  bold: {
    name: 'Bold',
    Icon: BoldIcon,
    isOn: (note: Note) => isWrapped(note, '**'),
    change: (note: Note) => toggleWrap(note, '**'),
  },
  italic: {
    name: 'Italic',
    Icon: ItalicIcon,
    isOn: (note: Note) => isWrapped(note, '_'),
    change: (note: Note) => toggleWrap(note, '_'),
  },
  list: { name: 'List', Icon: ListIcon, isOn: isList, change: toggleList },
};

type ToolsProps = { note: Note; onChange: (change: (note: Note) => Note) => void };

const formats = ['bold', 'italic'] as const;

const Named = ({ name, children }: { name: string; children: ReactElement }) => (
  <Tooltip>
    <TooltipTrigger render={children} />
    <TooltipPopup>{name}</TooltipPopup>
  </Tooltip>
);

const FormatTools = ({ note, onChange }: ToolsProps) => (
  <ToggleGroup
    aria-label="Letters"
    className="gap-1"
    multiple
    size="sm"
    value={formats.filter((format) => tools[format].isOn(note))}
  >
    {formats.map((format) => {
      const { name, Icon, change } = tools[format];
      return (
        <Named key={format} name={name}>
          <ToolbarButton
            aria-label={name}
            render={<ToggleGroupItem onPressedChange={() => onChange(change)} value={format} />}
          >
            <Icon aria-hidden="true" />
          </ToolbarButton>
        </Named>
      );
    })}
  </ToggleGroup>
);

const ListTool = ({ note, onChange }: ToolsProps) => {
  const { name, Icon, isOn, change } = tools.list;
  return (
    <Named name={name}>
      <ToolbarButton
        aria-label={name}
        render={<Toggle onPressedChange={() => onChange(change)} pressed={isOn(note)} size="sm" />}
      >
        <Icon aria-hidden="true" />
      </ToolbarButton>
    </Named>
  );
};

const Tools = ({ note, onChange }: ToolsProps) => (
  <TooltipProvider>
    <Toolbar aria-label="Formatting" className="gap-1 rounded-none border-0 bg-transparent p-0">
      <FormatTools note={note} onChange={onChange} />
      <ToolbarSeparator className="mx-1" orientation="vertical" />
      <ListTool note={note} onChange={onChange} />
      <Named name="Link">
        <ToolbarButton
          aria-label="Link"
          onClick={() => onChange(addLink)}
          render={<Button size="icon-sm" variant="ghost" />}
        >
          <LinkIcon aria-hidden="true" />
        </ToolbarButton>
      </Named>
    </Toolbar>
  </TooltipProvider>
);

const NoteEditor = () => {
  const field = useRef<HTMLTextAreaElement>(null);
  const [note, setNote] = useState<Note>({
    text: firstText,
    start: firstText.length,
    end: firstText.length,
  });
  const read = ({ currentTarget }: SyntheticEvent<HTMLTextAreaElement>) =>
    setNote({
      text: currentTarget.value,
      start: currentTarget.selectionStart,
      end: currentTarget.selectionEnd,
    });
  // The new text has to be on the page before its words can be picked again.
  const apply = (change: (note: Note) => Note) => {
    const next = change(note);
    flushSync(() => setNote(next));
    field.current?.focus();
    field.current?.setSelectionRange(next.start, next.end);
  };

  return (
    <InputGroup>
      <InputGroupTextarea
        aria-labelledby="early-shift"
        onChange={read}
        onSelect={read}
        ref={field}
        value={note.text}
      />
      <InputGroupAddon align="block-start" className="border-b p-1 [.border-b]:pb-1">
        <Tools note={note} onChange={apply} />
      </InputGroupAddon>
    </InputGroup>
  );
};

export function Textarea13() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle id="early-shift">Note for the early shift</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Wednesday</CardAction>
      </CardHeader>
      <CardPanel>
        <NoteEditor />
      </CardPanel>
      <CardFooter>
        <CardDescription>Goes to 6 technicians</CardDescription>
        <Button>Post note</Button>
      </CardFooter>
    </Card>
  );
}
