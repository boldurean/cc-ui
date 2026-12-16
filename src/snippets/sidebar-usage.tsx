import type { ReactNode } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/registry/default/ui/sidebar';

export const AppShell = ({ children }: { children: ReactNode }) => (
  <SidebarProvider>
    <Sidebar aria-label="Main" variant="inset">
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive
                render={({ children: label, ...props }) => (
                  <a {...props} href="/orders" aria-current="page">
                    {label}
                  </a>
                )}
              >
                Orders
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    <SidebarInset>
      <SidebarTrigger />
      {children}
    </SidebarInset>
  </SidebarProvider>
);
