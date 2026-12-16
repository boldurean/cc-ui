'use client';

import {
  BoldIcon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  type LucideIcon,
  UndoIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Separator } from '@/registry/default/ui/separator';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton } from '@/registry/default/ui/toolbar';

const looks = {
  bold: { name: 'Bold', Icon: BoldIcon },
  italic: { name: 'Italic', Icon: ItalicIcon },
  list: { name: 'List', Icon: ListIcon },
};

type Look = keyof typeof looks;

const tasks = [
  'Swap disk 5 in rack A2',
  'Take the old disk back to wipe it',
  'Call Vasilii when you are done',
];

const listLook = 'flex list-disc flex-col gap-1 ps-4 marker:text-muted-foreground';

type ToolProps = { name: string; Icon: LucideIcon; disabled?: boolean; onClick?: () => void };

const Tool = ({ name, Icon, disabled = false, onClick }: ToolProps) => (
  <ToolbarButton
    aria-label={name}
    disabled={disabled}
    onClick={onClick}
    render={<Button size="icon-sm" variant="ghost" />}
  >
    <Icon aria-hidden="true" />
  </ToolbarButton>
);

const Line = () => <Separator className="mx-1 my-1" orientation="vertical" />;

const lookNames = ['bold', 'italic', 'list'] as const;

type LookToolsProps = { active: Look[]; onChange: (active: Look[]) => void };

const LookTools = ({ active, onChange }: LookToolsProps) => (
  <ToggleGroup
    aria-label="Look of the text"
    className="gap-1 @max-2xs:gap-0"
    multiple
    onValueChange={(next) => onChange(lookNames.filter((look) => next.includes(look)))}
    size="sm"
    value={active}
  >
    {lookNames.map((look) => {
      const { name, Icon } = looks[look];
      return (
        <ToolbarButton aria-label={name} key={look} render={<ToggleGroupItem value={look} />}>
          <Icon aria-hidden="true" />
        </ToolbarButton>
      );
    })}
  </ToggleGroup>
);

type ToolsProps = LookToolsProps & { onUndo?: () => void };

const Tools = ({ active, onChange, onUndo }: ToolsProps) => (
  <Toolbar
    aria-label="Formatting"
    className="gap-1 rounded-none border-0 bg-transparent px-3 py-2.5 @max-2xs:gap-0 @max-2xs:px-1"
  >
    <Tool Icon={UndoIcon} disabled={onUndo === undefined} name="Undo" onClick={onUndo} />
    <Line />
    <LookTools active={active} onChange={onChange} />
    <Line />
    <Tool Icon={LinkIcon} name="Add a link" />
    <Tool Icon={ImageIcon} name="Add a picture" />
  </Toolbar>
);

const FirstLines = ({ active }: { active: Look[] }) => {
  const weight = active.includes('bold') ? 'font-semibold' : '';
  const slant = active.includes('italic') ? 'italic' : '';
  const words = (
    <>
      Park behind Hall 2. The elevator is out until Thursday, so{' '}
      <span className={`${weight} ${slant}`}>bring the cart</span> for the two servers.
    </>
  );

  return active.includes('list') ? (
    <ul className={listLook}>
      <li>{words}</li>
    </ul>
  ) : (
    <p>{words}</p>
  );
};

export function Separator2() {
  // Every change adds a step, so undo only has to drop the last one.
  const [steps, setSteps] = useState<Look[][]>([[], ['bold']]);
  const active = steps.at(-1) ?? [];

  const change = (next: Look[]) => setSteps([...steps, next]);
  const undo = steps.length > 1 ? () => setSteps(steps.slice(0, -1)) : undefined;

  return (
    <Frame className="@container w-full max-w-82">
      <Tools active={active} onChange={change} onUndo={undo} />
      <FramePanel className="flex flex-col gap-3 p-4 text-sm leading-5">
        <p className="font-semibold text-base leading-5">Visit to Dublin</p>
        <FirstLines active={active} />
        <ul className={listLook}>
          {tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
