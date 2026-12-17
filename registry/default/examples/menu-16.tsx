'use client';

import { BellIcon, LogOutIcon, MoonIcon, PencilIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const deliveries = [
  { time: '9:40', place: 'Cork', boxes: 4 },
  { time: '11:15', place: 'Leeds', boxes: 12 },
  { time: '13:30', place: 'Bristol', boxes: 2 },
  { time: '14:45', place: 'Cork', boxes: 8 },
  { time: '15:30', place: 'Dublin', boxes: 6 },
];

const AccountButton = () => (
  <MenuTrigger
    render={
      <Button
        aria-label="Account of Vasilii Boldurean"
        className="rounded-full before:rounded-full"
        size="icon"
        variant="ghost"
      />
    }
  >
    <Avatar className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
  </MenuTrigger>
);

const AccountMenu = ({ dark, onDark }: { dark: boolean; onDark: (dark: boolean) => void }) => (
  <Menu>
    <AccountButton />
    <MenuPopup align="end" className="w-58">
      <MenuGroup>
        <MenuGroupLabel className="text-sm leading-4.5">
          <span className="block font-semibold text-foreground">Vasilii Boldurean</span>
          <span className="block font-normal text-xs leading-4">vasilii@example.com</span>
        </MenuGroupLabel>
        <MenuSeparator />
        <MenuItem>
          <PencilIcon aria-hidden="true" />
          Edit your details
        </MenuItem>
        <MenuItem>
          <BellIcon aria-hidden="true" />
          Email notices
        </MenuItem>
        <MenuCheckboxItem checked={dark} onCheckedChange={onDark} variant="switch">
          <span className="flex items-center gap-2">
            <MoonIcon aria-hidden="true" className="-mx-0.5 opacity-80" />
            Dark colors
          </span>
        </MenuCheckboxItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem>
        <LogOutIcon aria-hidden="true" />
        Sign out
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const Deliveries = () => (
  <ul className="border-t px-4 py-1 text-sm">
    {deliveries.map(({ time, place, boxes }) => (
      <li className="flex h-12 items-center" key={time}>
        <span className="w-15 text-muted-foreground tabular-nums">{time}</span>
        <span className="flex-1 font-medium">{place}</span>
        <span className="text-muted-foreground tabular-nums">{boxes} boxes</span>
      </li>
    ))}
  </ul>
);

export function Menu16() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`w-full max-w-82 overflow-hidden rounded-2xl border bg-background text-foreground shadow-xs/5 ${dark ? 'dark' : ''}`}
    >
      <div className="flex h-13 items-center gap-1 ps-4 pe-2">
        <p className="flex-1 font-semibold text-base">Deliveries today</p>
        <Button aria-label="Notices" size="icon" variant="ghost">
          <BellIcon aria-hidden="true" />
        </Button>
        <AccountMenu dark={dark} onDark={setDark} />
      </div>
      <Deliveries />
    </div>
  );
}
