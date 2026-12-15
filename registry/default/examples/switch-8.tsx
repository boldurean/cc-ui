'use client';

import { BellIcon, MailIcon, PhoneIcon } from 'lucide-react';
import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const channels = [
  { id: 'app', name: 'In the app', when: 'Right away', Icon: BellIcon },
  { id: 'email', name: 'Email', when: 'Every morning at 7:00', Icon: MailIcon },
  { id: 'text', name: 'Text to your phone', when: 'Only when nothing is left', Icon: PhoneIcon },
];

type ChannelProps = {
  channel: (typeof channels)[number];
  on: boolean;
  onChange: (on: boolean) => void;
};

const Channel = ({ channel: { name, when, Icon }, on, onChange }: ChannelProps) => (
  <Field className="flex-row items-center gap-3 border-t px-4 py-2.5 first:border-t-0">
    <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <div className="grid flex-1 gap-1">
      <FieldLabel>{name}</FieldLabel>
      <FieldDescription>{when}</FieldDescription>
    </div>
    <Switch checked={on} onCheckedChange={onChange} />
  </Field>
);

export function Switch8() {
  const [chosen, setChosen] = useState(['app', 'email']);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Low stock alerts</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {chosen.length === 0 ? 'All off' : `${chosen.length} on`}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {channels.map((channel) => (
          <Channel
            channel={channel}
            key={channel.id}
            on={chosen.includes(channel.id)}
            onChange={(on) =>
              setChosen((ids) =>
                on ? [...ids, channel.id] : ids.filter((id) => id !== channel.id)
              )
            }
          />
        ))}
      </FramePanel>
    </Frame>
  );
}
