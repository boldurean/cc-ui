import { getRouteApi, useLocation } from '@tanstack/react-router';
import type * as PageTree from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { Brand } from '@/components/docs/brand';
import { DocsNav, NavFooter, SearchTrigger } from '@/components/docs/nav';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarRail,
} from '@/registry/default/ui/sidebar';

type ShellProps = { tree: PageTree.Root; children: ReactNode };

const rootApi = getRouteApi('__root__');

// The docs are built from our own Sidebar, inset variant (owner, 10 December 2026): the page is a
// card on the sidebar ground. The card keeps our radius ladder: rounded-3xl around an 8 px pad.
export const DocsShell = ({ tree, children }: ShellProps) => {
  // The scenes of a component belong to its page in the menu.
  const path = useLocation({
    select: ({ pathname }) => pathname.replace(/\/$/, '').replace('/docs/scenes/', '/docs/'),
  });
  const { sidebarOpen } = rootApi.useLoaderData();

  return (
    <SidebarProvider defaultOpen={sidebarOpen} className="font-sans text-foreground">
      <Sidebar variant="inset">
        <SidebarHeader>
          <Brand />
          <SearchTrigger />
        </SidebarHeader>
        <SidebarContent>
          <DocsNav nodes={tree.children} path={path} />
        </SidebarContent>
        <SidebarFooter className="p-0">
          <NavFooter />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0 p-2 md:peer-data-[variant=inset]:rounded-3xl">
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};
