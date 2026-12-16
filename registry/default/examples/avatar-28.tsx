'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const languages = { en: 'English', de: 'Deutsch', fr: 'Français' };

type Language = keyof typeof languages;

const AccountButton = () => (
  <MenuTrigger
    render={<Button className="h-11 rounded-lg ps-1.5 pe-2.5 text-sm sm:h-10" variant="ghost" />}
  >
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
        VB
      </AvatarFallback>
    </Avatar>
    <span className="text-start">
      <span className="block font-semibold leading-4.5">Vasilii Boldurean</span>
      <span className="block font-normal text-muted-foreground text-xs leading-4">
        Site lead, Dublin
      </span>
    </span>
    <ChevronDownIcon aria-hidden="true" className="size-3.5" />
  </MenuTrigger>
);

type LanguageProps = { language: Language; onPick: (language: Language) => void };

const LanguageMenu = ({ language, onPick }: LanguageProps) => (
  <MenuSub>
    <MenuSubTrigger>
      <span className="flex-1">Language</span>
      <span className="text-muted-foreground text-xs" lang={language}>
        {languages[language]}
      </span>
    </MenuSubTrigger>
    <MenuSubPopup>
      <MenuRadioGroup onValueChange={onPick} value={language}>
        {Object.entries(languages).map(([id, name]) => (
          <MenuRadioItem key={id} lang={id} value={id}>
            {name}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuSubPopup>
  </MenuSub>
);

const AccountMenu = ({ language, onPick }: LanguageProps) => (
  <Menu>
    <AccountButton />
    <MenuPopup align="end" className="w-56">
      <MenuGroup>
        <MenuGroupLabel className="font-normal">
          <span className="block leading-4">Signed in as</span>
          <span className="block font-medium text-foreground text-sm leading-5">
            vasilii@example.com
          </span>
        </MenuGroupLabel>
        <MenuSeparator />
        <MenuItem>Profile</MenuItem>
        <MenuItem>
          My sites
          <span className="ms-auto text-muted-foreground text-xs tabular-nums">4</span>
        </MenuItem>
        <LanguageMenu language={language} onPick={onPick} />
        <MenuItem>
          Shortcuts
          <MenuShortcut>?</MenuShortcut>
        </MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem>Sign out</MenuItem>
    </MenuPopup>
  </Menu>
);

export function Avatar28() {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="@container w-full max-w-82 rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between gap-2 ps-4 pe-2">
        <p className="font-semibold text-sm @max-2xs:sr-only">Orders</p>
        <AccountMenu language={language} onPick={setLanguage} />
      </div>
    </div>
  );
}
