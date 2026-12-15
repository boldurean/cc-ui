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
import { Toggle } from '@/registry/default/ui/toggle';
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

type LookToolProps = { look: Look; pressed: boolean; onToggle: (look: Look) => void };

const LookTool = ({ look, pressed, onToggle }: LookToolProps) => {
  const { name, Icon } = looks[look];
  return (
    <ToolbarButton
      aria-label={name}
      render={<Toggle onPressedChange={() => onToggle(look)} pressed={pressed} size="sm" />}
    >
      <Icon aria-hidden="true" />
    </ToolbarButton>
  );
};

type ToolsProps = { active: Look[]; onToggle: (look: Look) => void; onUndo?: () => void };

const Tools = ({ active, onToggle, onUndo }: ToolsProps) => (
  <Toolbar
    aria-label="Formatting"
    className="gap-1 rounded-none border-0 bg-transparent px-3 py-2.5 @max-2xs:gap-0 @max-2xs:px-1"
  >
    <Tool Icon={UndoIcon} disabled={onUndo === undefined} name="Undo" onClick={onUndo} />
    <Line />
    <LookTool look="bold" onToggle={onToggle} pressed={active.includes('bold')} />
    <LookTool look="italic" onToggle={onToggle} pressed={active.includes('italic')} />
    <LookTool look="list" onToggle={onToggle} pressed={active.includes('list')} />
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

  const toggle = (look: Look) => {
    const next = active.includes(look) ? active.filter((on) => on !== look) : [...active, look];
    setSteps([...steps, next]);
  };
  const undo = steps.length > 1 ? () => setSteps(steps.slice(0, -1)) : undefined;

  return (
    <Frame className="@container w-full max-w-82">
      <Tools active={active} onToggle={toggle} onUndo={undo} />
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
