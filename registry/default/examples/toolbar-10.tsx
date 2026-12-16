'use client';

import {
  BatteryMediumIcon,
  CameraIcon,
  ClockIcon,
  EllipsisIcon,
  type LucideIcon,
  MapPinIcon,
  PackageIcon,
  PencilIcon,
  PhoneIcon,
} from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Textarea } from '@/registry/default/ui/textarea';
import { Toolbar, ToolbarButton } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const moreTools = [
  { id: 'note', name: 'Write a note', Icon: PencilIcon },
  { id: 'order', name: 'Order a spare disk', Icon: PackageIcon },
  { id: 'later', name: 'Come back later', Icon: ClockIcon },
] as const;

type MoreTool = (typeof moreTools)[number]['id'];

const Message = ({ title, note }: { title: string; note: string }) => (
  <div className="rounded-xl bg-muted px-3 py-2">
    <p className="font-medium text-sm leading-5">{title}</p>
    <p className="text-muted-foreground text-xs leading-4">{note}</p>
  </div>
);

const answers = {
  note: (
    <Field>
      <FieldLabel>What did you find?</FieldLabel>
      <Textarea placeholder="e.g. The old disk was full" />
    </Field>
  ),
  order: <Message note="It comes on Thursday" title="Spare disk ordered" />,
  later: <Message note="18 December, 10:00" title="Moved to Friday" />,
};

const phoneButton = (
  <Button className="size-11 rounded-xl sm:size-11" size="icon" variant="ghost" />
);

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  onClick?: () => void;
  render?: ReactElement;
};

const Tool = ({ name, Icon, render = phoneButton, ...props }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton aria-label={name} render={render} {...props}>
          <Icon aria-hidden="true" className="size-5" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

const MoreMenu = ({ onPick }: { onPick: (tool: MoreTool) => void }) => (
  <Menu>
    <Tool Icon={EllipsisIcon} name="More" render={<MenuTrigger render={phoneButton} />} />
    <MenuPopup align="end" className="w-46" side="top" sideOffset={12}>
      {moreTools.map(({ id, name, Icon }) => (
        <MenuItem className="min-h-10 sm:min-h-10" key={id} onClick={() => onPick(id)}>
          <Icon aria-hidden="true" />
          {name}
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

const StatusBar = () => (
  <div
    aria-hidden="true"
    className="flex h-8 items-center justify-between px-2.5 pt-1 font-medium text-xs"
  >
    10:06
    <BatteryMediumIcon className="size-4" />
  </div>
);

export function Toolbar10() {
  const [answer, setAnswer] = useState<MoreTool | null>(null);
  const [photos, setPhotos] = useState(0);

  return (
    <div className="flex h-100 w-full max-w-md items-center justify-center rounded-3xl border bg-muted">
      <div className="flex h-92 w-66 flex-col rounded-[1.875rem] border bg-foreground/12 p-1.5">
        <div className="flex flex-1 flex-col rounded-3xl bg-background px-2 pb-2">
          <StatusBar />
          <div className="flex flex-1 flex-col px-2 pt-2.5">
            <p className="text-muted-foreground text-xs">Visit 3 of 5</p>
            <p className="font-bold text-xl leading-7">Dublin, Hall 2</p>
            <p className="text-muted-foreground text-sm">Swap the disk in rack C6</p>
            <div aria-live="polite" className="flex flex-col gap-2 pt-3">
              {answer && answers[answer]}
              {photos > 0 && (
                <p className="text-muted-foreground text-xs">
                  {photos === 1 ? '1 photo added' : `${photos} photos added`}
                </p>
              )}
            </div>
          </div>
          <TooltipProvider>
            <Toolbar aria-label="Visit" className="justify-between rounded-2xl">
              <Tool Icon={PhoneIcon} name="Call" />
              <Tool Icon={MapPinIcon} name="Way there" />
              <Tool
                Icon={CameraIcon}
                name="Take a photo"
                onClick={() => setPhotos((count) => count + 1)}
              />
              <MoreMenu onPick={setAnswer} />
            </Toolbar>
          </TooltipProvider>
        </div>
      </div>
    </div>
  );
}
