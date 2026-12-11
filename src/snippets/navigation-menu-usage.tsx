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

export const SiteNavigation = () => (
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>
          Orders
          <NavigationMenuIcon />
        </NavigationMenuTrigger>
        <NavigationMenuContent className="w-64">
          <NavigationMenuLink href="/orders/track">Track an order</NavigationMenuLink>
          <NavigationMenuLink href="/orders/returns">Request a return</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuPopup />
  </NavigationMenu>
);
