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

const orderLinks = [
  { description: 'See where a parcel is right now.', href: '#track', title: 'Track an order' },
  { description: 'Send back what you don’t need.', href: '#returns', title: 'Request a return' },
  { description: 'Every order of the last two years.', href: '#history', title: 'Order history' },
  { description: 'Download invoices and credit notes.', href: '#invoices', title: 'Invoices' },
];

const helpLinks = [
  {
    description: 'Set up your account and place a first order.',
    href: '#start',
    title: 'Getting started',
  },
  {
    description: 'How we ship, deliver and take back your orders.',
    href: '#terms',
    title: 'Delivery terms',
  },
  {
    description: 'Ask a person. We answer within a working day.',
    href: '#desk',
    title: 'Service desk',
  },
];

type LinkCardProps = { description: string; href: string; title: string };

const LinkCard = ({ description, href, title }: LinkCardProps) => (
  <NavigationMenuLink href={href}>
    <span className="block font-medium">{title}</span>
    <span className="block text-muted-foreground">{description}</span>
  </NavigationMenuLink>
);

export const NavigationMenu1 = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>
          Orders
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="grid w-[calc(100vw-2rem)] gap-1 sm:w-md sm:grid-cols-2">
            {orderLinks.map((link) => (
              <li key={link.href}>
                <LinkCard {...link} />
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <NavigationMenuTrigger>
          Help
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="flex w-[calc(100vw-2rem)] flex-col gap-1 sm:w-80">
            {helpLinks.map((link) => (
              <li key={link.href}>
                <LinkCard {...link} />
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>

      <NavigationMenuItem>
        <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#status">
          Status
        </NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>

    <NavigationMenuPopup />
  </NavigationMenu>
);
