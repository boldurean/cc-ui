'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/registry/default/ui/card';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/registry/default/ui/navigation-menu';

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];

const languages = [
  { name: 'English', code: 'en', greeting: 'Welcome' },
  { name: 'Irish', code: 'ga', greeting: 'Fáilte' },
  { name: 'German', code: 'de', greeting: 'Willkommen' },
];

const footerLinks = [
  { title: 'Guide', href: '#guide' },
  { title: 'Delivery terms', href: '#delivery-terms' },
  { title: 'Contact', href: '#contact' },
];

type ChoiceProps = {
  name: string;
  options: readonly string[];
  current: string;
  onGo: (option: string) => void;
};

// Each one is a link to the same page for another site, or in another language.
const Choice = ({ name, options, current, onGo }: ChoiceProps) => (
  <div className="px-1">
    <p className="px-2 pt-1.5 pb-1 text-muted-foreground text-xs leading-4">{name}</p>
    <ul aria-label={name}>
      {options.map((option) => (
        <li key={option}>
          <NavigationMenuLink
            active={option === current}
            aria-current={option === current ? 'true' : undefined}
            className="flex h-9 items-center gap-2.5 px-2 py-0"
            href={`#${option.toLowerCase()}`}
            onClick={() => onGo(option)}
          >
            <CheckIcon
              aria-hidden="true"
              className={option === current ? 'size-4 shrink-0' : 'invisible size-4 shrink-0'}
            />
            {option}
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  </div>
);

const FooterLinks = () =>
  footerLinks.map(({ title, href }) => (
    <NavigationMenuItem key={href}>
      <NavigationMenuLink
        className={navigationMenuTriggerStyle(
          'font-normal text-muted-foreground text-sm hover:text-foreground @max-md:px-2'
        )}
        href={href}
      >
        {title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  ));

export function NavigationMenu13() {
  const [site, setSite] = useState('Dublin');
  const [language, setLanguage] = useState('English');
  const page = languages.find(({ name }) => name === language);

  return (
    <Card className="@container w-full max-w-2xl">
      <div aria-live="polite" className="m-4 h-48 rounded-lg bg-muted px-4 py-5">
        <p className="font-bold text-xl" lang={page?.code}>
          {page?.greeting}
        </p>
        <p className="text-muted-foreground text-sm">{site}</p>
      </div>
      <NavigationMenu aria-label="Footer" className="border-t px-3 py-3">
        <NavigationMenuList className="flex-wrap">
          <FooterLinks />
          <NavigationMenuItem className="@md:ms-auto">
            <NavigationMenuTrigger className="pe-2 text-sm @max-md:ps-2">
              <span className="sr-only">Site and language: </span>
              {site}, {language}
              <NavigationMenuIcon />
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid w-[calc(100vw-2rem)] grid-cols-2 divide-x sm:w-82">
                <Choice current={site} name="Site" onGo={setSite} options={sites} />
                <Choice
                  current={language}
                  name="Language"
                  onGo={setLanguage}
                  options={languages.map(({ name }) => name)}
                />
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuPopup align="end" side="top" />
      </NavigationMenu>
    </Card>
  );
}
