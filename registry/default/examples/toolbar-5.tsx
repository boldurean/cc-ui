'use client';

import { cn } from 'cn';
import {
  BoldIcon,
  ChevronDownIcon,
  EllipsisIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  type LucideIcon,
  UnderlineIcon,
  Undo2Icon,
} from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Toggle } from '@/registry/default/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const styles = {
  text: { name: 'Text', className: '' },
  heading: { name: 'Heading', className: 'font-semibold text-base' },
  small: { name: 'Small', className: 'text-xs' },
};

const styleNames = ['text', 'heading', 'small'] as const;

const marks = {
  bold: { name: 'Bold', Icon: BoldIcon, className: 'font-bold' },
  italic: { name: 'Italic', Icon: ItalicIcon, className: 'italic' },
  underline: { name: 'Underline', Icon: UnderlineIcon, className: 'underline' },
  link: { name: 'Link', Icon: LinkIcon, className: 'text-info-foreground underline' },
};

const markNames = ['bold', 'italic', 'underline', 'link'] as const;
const textMarks = ['bold', 'italic', 'underline'] as const;
const moreMarks = ['italic', 'underline', 'link'] as const;

const lists = {
  plain: { Tag: 'ul', className: '' },
  bullets: { Tag: 'ul', className: 'list-disc ps-4' },
  numbers: { Tag: 'ol', className: 'list-decimal ps-4' },
} as const;

const listNames = ['bullets', 'numbers'] as const;

type Mark = keyof typeof marks;
type Note = { style: keyof typeof styles; marks: Mark[]; list: keyof typeof lists };

const firstNote: Note = { style: 'text', marks: ['bold'], list: 'bullets' };
const jobs = [
  '240 patch cables in 8 boxes',
  'Ring the bell, Vasilii opens',
  'Count the boxes and sign',
];

type ToolsProps = { note: Note; onChange: (change: Partial<Note>) => void };

const StyleItems = ({ note, onChange }: ToolsProps) => (
  <MenuRadioGroup onValueChange={(style) => onChange({ style })} value={note.style}>
    {styleNames.map((name) => (
      <MenuRadioItem closeOnClick key={name} value={name}>
        {styles[name].name}
      </MenuRadioItem>
    ))}
  </MenuRadioGroup>
);

const StyleMenu = ({ note, onChange }: ToolsProps) => (
  <Menu>
    <ToolbarButton
      className="@max-sm:hidden"
      render={<MenuTrigger render={<Button variant="ghost" />} />}
    >
      <span className="sr-only">Style, </span>
      {styles[note.style].name}
      <ChevronDownIcon aria-hidden="true" />
    </ToolbarButton>
    <MenuPopup align="start">
      <StyleItems note={note} onChange={onChange} />
    </MenuPopup>
  </Menu>
);

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  render: ReactElement;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
};

const iconButton = <Button size="icon" variant="ghost" />;

const Tool = ({ name, Icon, ...props }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton aria-label={name} {...props}>
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

// Bold, italic and underline act on the same words, and any of them can be on.
const TextTools = ({ note, onChange }: ToolsProps) => (
  <ToggleGroup
    aria-label="Marked words"
    className="gap-1"
    multiple
    onValueChange={(next) => onChange({ marks: markNames.filter((mark) => next.includes(mark)) })}
    value={note.marks}
  >
    {textMarks.map((mark) => (
      <Tool
        Icon={marks[mark].Icon}
        className={mark === 'bold' ? undefined : '@max-sm:hidden'}
        key={mark}
        name={marks[mark].name}
        render={<ToggleGroupItem value={mark} />}
      />
    ))}
  </ToggleGroup>
);

// A list has bullets or numbers, so a press on one releases the other.
const ListTools = ({ note, onChange }: ToolsProps) => (
  <ToggleGroup
    aria-label="List"
    className="gap-1"
    onValueChange={(next) =>
      onChange({ list: listNames.find((name) => next.includes(name)) ?? 'plain' })
    }
    value={[note.list]}
  >
    <Tool Icon={ListIcon} name="Bullets" render={<ToggleGroupItem value="bullets" />} />
    <Tool
      Icon={ListOrderedIcon}
      className="@max-sm:hidden"
      name="Numbers"
      render={<ToggleGroupItem value="numbers" />}
    />
  </ToggleGroup>
);

const withMark = (note: Note, mark: Mark, on: boolean) =>
  on ? [...note.marks, mark] : note.marks.filter((one) => one !== mark);

const LinkTool = ({ note, onChange }: ToolsProps) => (
  <Tool
    Icon={LinkIcon}
    className="@max-sm:hidden"
    name="Link"
    render={
      <Toggle
        onPressedChange={(on) => onChange({ marks: withMark(note, 'link', on) })}
        pressed={note.marks.includes('link')}
      />
    }
  />
);

// The tools that leave the bar on a narrow card wait here.
const MoreMenu = ({ note, onChange }: ToolsProps) => (
  <Menu>
    <Tool
      Icon={EllipsisIcon}
      className="@sm:hidden"
      name="More"
      render={<MenuTrigger render={iconButton} />}
    />
    <MenuPopup align="end">
      <StyleItems note={note} onChange={onChange} />
      <MenuSeparator />
      {moreMarks.map((mark) => (
        <MenuCheckboxItem
          checked={note.marks.includes(mark)}
          key={mark}
          onCheckedChange={(on) => onChange({ marks: withMark(note, mark, on) })}
        >
          {marks[mark].name}
        </MenuCheckboxItem>
      ))}
      <MenuCheckboxItem
        checked={note.list === 'numbers'}
        onCheckedChange={(on) => onChange({ list: on ? 'numbers' : 'plain' })}
      >
        Numbers
      </MenuCheckboxItem>
    </MenuPopup>
  </Menu>
);

const NoteText = ({ note }: { note: Note }) => {
  const { Tag, className } = lists[note.list];
  return (
    <div className="flex min-h-72 flex-col gap-4 px-3 pt-5 text-sm leading-6">
      <p className="font-semibold text-base">Note for PO-48213</p>
      <p className={styles[note.style].className}>
        Tim, please use the{' '}
        <mark
          className={cn(
            'bg-info/24 px-0.5 text-foreground',
            note.marks.map((mark) => marks[mark].className)
          )}
        >
          back gate
        </mark>{' '}
        in Dublin. The front gate is closed until Friday.
      </p>
      <Tag className={cn('flex flex-col gap-1', className)}>
        {jobs.map((job) => (
          <li className="list-item" key={job}>
            {job}
          </li>
        ))}
      </Tag>
      <p>Thank you, Michael</p>
    </div>
  );
};

export function Toolbar5() {
  const [history, setHistory] = useState([firstNote]);
  const note = history.at(-1) ?? firstNote;
  const change = (next: Partial<Note>) => setHistory([...history, { ...note, ...next }]);

  return (
    <div className="@container w-full max-w-md rounded-3xl border bg-background p-2 shadow-xs/5">
      <TooltipProvider>
        <Toolbar aria-label="Note formatting" className="@max-sm:gap-1">
          <StyleMenu note={note} onChange={change} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <TextTools note={note} onChange={change} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <ListTools note={note} onChange={change} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <LinkTool note={note} onChange={change} />
          <Tool
            Icon={Undo2Icon}
            className="ms-auto"
            disabled={history.length === 1}
            name="Undo"
            onClick={() => setHistory(history.slice(0, -1))}
            render={iconButton}
          />
          <MoreMenu note={note} onChange={change} />
        </Toolbar>
      </TooltipProvider>
      <NoteText note={note} />
    </div>
  );
}
