import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from '@/registry/default/ui/navigation-menu';

const audiences = [
  {
    hint: 'Stock, deliveries, returns',
    label: 'Warehouses',
    links: [
      { href: '#stock', note: 'What is on each shelf', title: 'Stock levels' },
      { href: '#inbound', note: 'What comes, and when', title: 'Inbound deliveries' },
      { href: '#returns', note: 'What people sent back', title: 'Returns to process' },
    ],
    value: 'warehouses',
  },
  {
    hint: 'Desks, kit, supplies',
    label: 'Offices',
    links: [
      { href: '#kit', note: 'Screens, docks and keyboards', title: 'Desk kit' },
      { href: '#supplies', note: 'Cables, adapters and labels', title: 'Office supplies' },
    ],
    value: 'offices',
  },
  {
    hint: 'Vans, tools, site kit',
    label: 'Field teams',
    links: [
      { href: '#vans', note: 'What each van carries', title: 'Van stock' },
      { href: '#tools', note: 'Who has which tool', title: 'Tools on loan' },
      { href: '#site', note: 'Racks, rails and cable ties', title: 'Site kit' },
      { href: '#safety', note: 'Gloves, shoes and vests', title: 'Safety gear' },
    ],
    value: 'field',
  },
];

// The second level stays in the same panel: a vertical list on the left and its own viewport on
// the right, with no popup of its own.
export const NavigationMenu3 = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>
          Catalog
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent className="p-0">
          <NavigationMenu defaultValue="warehouses" orientation="vertical">
            <div className="grid w-[calc(100vw-2rem)] grid-cols-[11rem_minmax(0,1fr)] sm:w-lg">
              <NavigationMenuList className="border-e p-1">
                {audiences.map(({ hint, label, links, value }) => (
                  <NavigationMenuItem key={value} value={value}>
                    <NavigationMenuTrigger className="h-auto w-full flex-col items-start gap-0 px-3 py-2 text-start font-normal sm:h-auto">
                      <span className="font-medium">{label}</span>
                      <span className="text-muted-foreground">{hint}</span>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex flex-col gap-1">
                        {links.map((link) => (
                          <li key={link.href}>
                            <NavigationMenuLink href={link.href}>
                              <span className="block font-medium">{link.title}</span>
                              <span className="block text-muted-foreground max-sm:hidden">
                                {link.note}
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <NavigationMenuViewport className="min-h-44 sm:min-h-61" />
            </div>
          </NavigationMenu>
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
