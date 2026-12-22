'use client';

import { useState } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { PasswordField } from '@/registry/default/ui/password-field';

const ways = [
  { name: 'Console', note: 'With a cable', password: 'copper bridge 52' },
  { name: 'Web page', note: 'In the browser', password: 'north lamp 31' },
  { name: 'Remote access', note: 'From other sites', password: 'silent train 86' },
] as const;

type Way = (typeof ways)[number];

type WayRowProps = { way: Way; revealed: boolean; onReveal: (revealed: boolean) => void };

const WayRow = ({ way: { name, note, password }, revealed, onReveal }: WayRowProps) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 first:border-t-0 @max-2xs:flex-col @max-2xs:items-stretch @max-2xs:gap-2">
    <div className="flex-1 whitespace-nowrap">
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <PasswordField
      aria-label={`Password, ${name}`}
      autoComplete="off"
      className="w-42 @max-2xs:w-full"
      onRevealedChange={onReveal}
      readOnly
      revealed={revealed}
      toggleLabel={`Show password, ${name}`}
      value={password}
    />
  </li>
);

export function PasswordField17() {
  // One name and not a list, so a second password can't stay open.
  const [shown, setShown] = useState<Way['name'] | null>('Web page');

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-11 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Core switch, 48 ports</FrameTitle>
        <p className="shrink-0 text-muted-foreground text-sm">SW-480</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {ways.map((way) => (
            <WayRow
              key={way.name}
              onReveal={(revealed) => setShown(revealed ? way.name : null)}
              revealed={shown === way.name}
              way={way}
            />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p className="text-muted-foreground text-sm">Showing one hides the others</p>
      </FrameFooter>
    </Frame>
  );
}
