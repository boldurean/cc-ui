'use client';

import {
  ChevronDownIcon,
  EllipsisIcon,
  FileTextIcon,
  type LucideIcon,
  PaperclipIcon,
  ScanBarcodeIcon,
  XIcon,
} from 'lucide-react';
import { type ChangeEvent, type ReactElement, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Textarea } from '@/registry/default/ui/textarea';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type AttachedFile = { name: string; megabytes: number };
type Draft = { text: string; caret: number };

const firstFiles: AttachedFile[] = [{ name: 'port-12.jpg', megabytes: 1.2 }];
const firstText =
  'It was the cable. The new one is in, and port 12 has been back on since 10:20. Serial of the switch: SN-7731-0219';

// What the scanner reads, one label after the other.
const serials = ['SN-7731-0219', 'SN-7731-0224', 'SN-7731-0230'];

const answers = [
  { name: 'New cable', text: 'The cable was bad, so a new one is in.' },
  { name: 'Please test', text: 'Please test it again and tell us if it works.' },
  { name: 'Part on order', text: 'We wait for a part. It comes on Thursday.' },
];

// Puts words where the caret was, with a space in front when a word ends there.
const insert = ({ text, caret }: Draft, words: string): Draft => {
  const before = text.slice(0, caret);
  const start = `${before}${/\S$/.test(before) ? ' ' : ''}${words}`;
  return { text: `${start}${text.slice(caret)}`, caret: start.length };
};

// A file with a name that is already in the list stays out, so names can be keys.
const addNew = (files: AttachedFile[], more: AttachedFile[]) => [
  ...files,
  ...more.filter(({ name }) => files.every((file) => file.name !== name)),
];

const toAttached = ({ name, size }: File): AttachedFile => ({
  name,
  megabytes: Math.max(0.1, size / 1_000_000),
});

const Question = () => (
  <FramePanel className="flex gap-3 p-4">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-azure-500/12 text-[.625rem] text-azure-700 dark:bg-azure-400/16 dark:text-azure-300">
        AQ
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1 text-sm leading-5">
      <p className="flex items-baseline justify-between gap-3 font-medium">
        Anthony Quane
        <span className="font-normal text-muted-foreground text-xs tabular-nums">9:20</span>
      </p>
      <p className="mt-0.5">Is it the cable or the port?</p>
    </div>
  </FramePanel>
);

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  className?: string;
  onClick?: () => void;
  render?: ReactElement;
};

const iconButton = <Button size="icon-sm" variant="ghost" />;

const Tool = ({ name, Icon, render = iconButton, ...props }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton aria-label={name} render={render} {...props}>
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

type InsertProps = { onInsert: (words: string) => void };

const AnswerItems = ({ onInsert }: InsertProps) =>
  answers.map(({ name, text }) => (
    <MenuItem key={name} onClick={() => onInsert(text)}>
      {name}
    </MenuItem>
  ));

const AnswerMenu = ({ onInsert }: InsertProps) => (
  <Menu>
    <ToolbarButton
      className="@max-sm:hidden"
      render={<MenuTrigger render={<Button size="sm" variant="ghost" />} />}
    >
      Saved answers
      <ChevronDownIcon aria-hidden="true" />
    </ToolbarButton>
    <MenuPopup align="start">
      <AnswerItems onInsert={onInsert} />
    </MenuPopup>
  </Menu>
);

// On a narrow card the saved answers wait here.
const MoreMenu = ({ onInsert }: InsertProps) => (
  <Menu>
    <Tool
      Icon={EllipsisIcon}
      className="@sm:hidden"
      name="More"
      render={<MenuTrigger render={iconButton} />}
    />
    <MenuPopup align="start">
      <MenuGroup>
        <MenuGroupLabel>Saved answers</MenuGroupLabel>
        <AnswerItems onInsert={onInsert} />
      </MenuGroup>
    </MenuPopup>
  </Menu>
);

type ReplyToolsProps = InsertProps & { text: string; onAttach: () => void };

const ReplyTools = ({ text, onAttach, onInsert }: ReplyToolsProps) => {
  const scan = () =>
    onInsert(serials.find((serial) => !text.includes(serial)) ?? serials.at(0) ?? '');

  return (
    <TooltipProvider>
      <Toolbar aria-label="Reply" className="gap-1 rounded-lg bg-muted/72">
        <Tool Icon={PaperclipIcon} name="Attach a file" onClick={onAttach} />
        <Tool Icon={ScanBarcodeIcon} name="Scan a serial number" onClick={scan} />
        <ToolbarSeparator className="@max-sm:hidden" />
        <AnswerMenu onInsert={onInsert} />
        <MoreMenu onInsert={onInsert} />
        <ToolbarButton
          className="ms-auto"
          disabled={text.trim() === ''}
          render={<Button size="sm" />}
        >
          Send
        </ToolbarButton>
      </Toolbar>
    </TooltipProvider>
  );
};

const splitAtSerials = (text: string) => {
  const parts = text.split(/(SN-\d{4}-\d{4})/);
  return parts
    .map((part, index) => ({ part, start: parts.slice(0, index).join('').length }))
    .filter(({ part }) => part !== '');
};

// The same words in the same place behind the field. Only the wash under a serial number shows.
const SerialWash = ({ text }: { text: string }) => (
  <div aria-hidden="true" className="whitespace-pre-wrap wrap-break-word px-2 text-transparent">
    {splitAtSerials(text).map(({ part, start }) =>
      part.startsWith('SN-') ? (
        <mark
          className="-mx-0.5 rounded-sm bg-info/16 px-0.5 text-transparent dark:bg-info/32"
          key={start}
        >
          {part}
        </mark>
      ) : (
        <span key={start}>{part}</span>
      )
    )}{' '}
  </div>
);

type FileChipProps = { file: AttachedFile; onRemove: () => void };

const FileChip = ({ file: { name, megabytes }, onRemove }: FileChipProps) => (
  <li className="flex h-8 min-w-0 items-center gap-2 rounded-lg bg-muted ps-2.5 pe-1 text-sm">
    <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <span className="truncate">{name}</span>
    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
      {megabytes.toFixed(1)} MB
    </span>
    <Button aria-label={`Remove ${name}`} onClick={onRemove} size="icon-xs" variant="ghost">
      <XIcon aria-hidden="true" />
    </Button>
  </li>
);

type TextFieldProps = { text: string; onChange: (change: Partial<Draft>) => void };

const TextField = ({ text, onChange }: TextFieldProps) => (
  <Field className="gap-1">
    <FieldLabel className="px-2 font-normal text-muted-foreground text-xs sm:text-xs">
      Your reply
    </FieldLabel>
    <div className="grid min-h-28 w-full text-base/6 *:[grid-area:1/1] sm:text-sm/5.5">
      <SerialWash text={text} />
      <Textarea
        className="[&_textarea]:block [&_textarea]:h-full [&_textarea]:resize-none [&_textarea]:px-2 [&_textarea]:py-0"
        onChange={({ target }) => onChange({ text: target.value, caret: target.selectionStart })}
        onSelect={({ currentTarget }) => onChange({ caret: currentTarget.selectionStart })}
        placeholder="e.g. The port is back on"
        unstyled
        value={text}
      />
    </div>
  </Field>
);

export function Toolbar13() {
  const [draft, setDraft] = useState({ text: firstText, caret: firstText.length });
  const [files, setFiles] = useState(firstFiles);
  const picker = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const attach = ({ target }: ChangeEvent<HTMLInputElement>) =>
    setFiles(addNew(files, [...(target.files ?? [])].map(toAttached)));

  // The button goes away with its file, so the focus moves to the list.
  const remove = (file: AttachedFile) => {
    setFiles(files.filter((one) => one !== file));
    list.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="min-h-12 flex-row flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <FrameTitle>Ticket 4812</FrameTitle>
        <p className="text-muted-foreground text-sm">Switch port down in Hall 2</p>
      </FrameHeader>
      <Question />
      <FramePanel className="flex flex-col gap-2 p-2">
        <ReplyTools
          onAttach={() => picker.current?.click()}
          onInsert={(words) => setDraft((current) => insert(current, words))}
          text={draft.text}
        />
        <TextField
          onChange={(change) => setDraft((current) => ({ ...current, ...change }))}
          text={draft.text}
        />
        {/* A new field for every list, so a file that was taken off can be picked again. */}
        <input
          aria-label="Attach a file"
          hidden
          key={files.length}
          multiple
          onChange={attach}
          ref={picker}
          type="file"
        />
        <ul
          aria-label="Files"
          aria-live="polite"
          className="flex min-h-8 flex-wrap gap-1 outline-none"
          ref={list}
          tabIndex={-1}
        >
          {files.map((file) => (
            <FileChip file={file} key={file.name} onRemove={() => remove(file)} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
