import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Breadcrumb1() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <Menu>
            <MenuTrigger
              aria-label="Show hidden pages"
              render={
                <Button className="-m-1.5 text-muted-foreground" size="icon-sm" variant="ghost" />
              }
            >
              <BreadcrumbEllipsis />
            </MenuTrigger>
            <MenuPopup align="start">
              <MenuItem
                render={({ children, ...props }) => (
                  <a {...props} href="/warehouse">
                    {children}
                  </a>
                )}
              >
                Warehouse
              </MenuItem>
              <MenuItem
                render={({ children, ...props }) => (
                  <a {...props} href="/warehouse/orders">
                    {children}
                  </a>
                )}
              >
                Orders
              </MenuItem>
              {/* A phone has no room for this step, so it moves in here. */}
              <MenuItem
                className="sm:hidden"
                render={({ children, ...props }) => (
                  <a {...props} href="/warehouse/orders/4821">
                    {children}
                  </a>
                )}
              >
                Order 4821
              </MenuItem>
            </MenuPopup>
          </Menu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="max-sm:hidden">
          <BreadcrumbLink href="/warehouse/orders/4821">Order 4821</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="max-sm:hidden" />
        <BreadcrumbItem>
          <BreadcrumbPage>Parts</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
