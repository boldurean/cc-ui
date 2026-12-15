'use client';

import { cn } from 'cn';
import {
  BoldIcon,
  ChevronDownIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  type LucideIcon,
  UnderlineIcon,
  Undo2Icon,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Toggle } from '@/registry/default/ui/toggle';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';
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

const lists = {
  plain: { Tag: 'ul', className: '' },
  bullets: { Tag: 'ul', className: 'list-disc ps-4' },
  numbers: { Tag: 'ol', className: 'list-decimal ps-4' },
} as const;

type Mark = keyof typeof marks;
type Note = { style: keyof typeof styles; marks: Mark[]; list: keyof typeof lists };

const firstNote: Note = { style: 'text', marks: ['bold'], list: 'bullets' };
const jobs = [
  '240 patch cables in 8 boxes',
  'Ring the bell, Vasilii opens',
  'Count the boxes and sign',
];

type ToolsProps = { note: Note; onChange: (change: Partial<Note>) => void };

const StyleMenu = ({ note, onChange }: ToolsProps) => (
  <Menu>
    <ToolbarButton render={<MenuTrigger render={<Button variant="ghost" />} />}>
      <span className="sr-only">Style, </span>
      {styles[note.style].name}
      <ChevronDownIcon aria-hidden="true" />
    </ToolbarButton>
    <MenuPopup align="start">
      <MenuRadioGroup onValueChange={(style) => onChange({ style })} value={note.style}>
        {styleNames.map((name) => (
          <MenuRadioItem closeOnClick key={name} value={name}>
            {styles[name].name}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  on: boolean;
  onPress: (on: boolean) => void;
  className?: string;
};

const Tool = ({ name, Icon, on, onPress, className }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton
          aria-label={name}
          className={className}
          render={<Toggle onPressedChange={onPress} pressed={on} />}
        >
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

const MarkTool = ({
  mark,
  note,
  onChange,
  className,
}: ToolsProps & { mark: Mark; className?: string }) => (
  <Tool
    Icon={marks[mark].Icon}
    className={className}
    name={marks[mark].name}
    on={note.marks.includes(mark)}
    onPress={(on) =>
      onChange({ marks: on ? [...note.marks, mark] : note.marks.filter((one) => one !== mark) })
    }
  />
);

const ListTools = ({ note, onChange }: ToolsProps) => (
  <ToolbarGroup>
    <Tool
      Icon={ListIcon}
      name="Bullets"
      on={note.list === 'bullets'}
      onPress={(on) => onChange({ list: on ? 'bullets' : 'plain' })}
    />
    <Tool
      Icon={ListOrderedIcon}
      className="@max-sm:hidden"
      name="Numbers"
      on={note.list === 'numbers'}
      onPress={(on) => onChange({ list: on ? 'numbers' : 'plain' })}
    />
  </ToolbarGroup>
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
          <ToolbarGroup>
            <MarkTool mark="bold" note={note} onChange={change} />
            <MarkTool className="@max-sm:hidden" mark="italic" note={note} onChange={change} />
            <MarkTool className="@max-sm:hidden" mark="underline" note={note} onChange={change} />
          </ToolbarGroup>
          <ToolbarSeparator className="@max-sm:hidden" />
          <ListTools note={note} onChange={change} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <MarkTool className="@max-sm:hidden" mark="link" note={note} onChange={change} />
          <ToolbarButton
            aria-label="Undo"
            className="ms-auto"
            disabled={history.length === 1}
            onClick={() => setHistory(history.slice(0, -1))}
            render={<Button size="icon" variant="ghost" />}
          >
            <Undo2Icon aria-hidden="true" />
          </ToolbarButton>
        </Toolbar>
      </TooltipProvider>
      <NoteText note={note} />
    </div>
  );
}
