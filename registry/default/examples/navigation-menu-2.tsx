import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
} from '@/registry/default/ui/navigation-menu';

const orderLinks = [
  { description: 'See where a parcel is right now.', href: '#track', title: 'Track an order' },
  { description: 'Send back what you don’t need.', href: '#returns', title: 'Request a return' },
  { description: 'Every order of the last two years.', href: '#history', title: 'Order history' },
];

const helpLinks = [
  { description: 'How we ship and deliver.', href: '#terms', title: 'Delivery terms' },
  { description: 'Damaged parcels and refunds.', href: '#claims', title: 'Claims' },
  { description: 'Ask a person.', href: '#desk', title: 'Service desk' },
];

type LinkCardProps = { description: string; href: string; title: string };

const LinkCard = ({ description, href, title }: LinkCardProps) => (
  <NavigationMenuLink href={href}>
    <span className="block font-medium">{title}</span>
    <span className="block text-muted-foreground">{description}</span>
  </NavigationMenuLink>
);

// A second navigation menu sits inside the first panel, in a vertical list. Its panel opens to the
// right of the row that holds it.
export const NavigationMenu2 = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>
          Orders
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul className="flex w-64 flex-col gap-1">
            {orderLinks.map((link) => (
              <li key={link.href}>
                <LinkCard {...link} />
              </li>
            ))}
            <li>
              <NavigationMenu orientation="vertical">
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="h-auto w-full justify-between px-3 py-2 text-start font-normal sm:h-auto">
                      <span>
                        <span className="block font-medium">Help with orders</span>
                        <span className="block text-muted-foreground">Terms, claims, people.</span>
                      </span>
                      <NavigationMenuIcon />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex w-56 flex-col gap-1">
                        {helpLinks.map((link) => (
                          <li key={link.href}>
                            <LinkCard {...link} />
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
                <NavigationMenuPopup align="end" alignOffset={-5} side="right" sideOffset={9} />
              </NavigationMenu>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>

    <NavigationMenuPopup />
  </NavigationMenu>
);
