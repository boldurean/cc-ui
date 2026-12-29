import { getRouteApi, ScriptOnce, useLocation } from '@tanstack/react-router';
import { cn } from 'cn';
import type * as PageTree from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { Brand } from '@/components/docs/brand';
import { DocsNav, NavFooter, SearchTrigger } from '@/components/docs/nav';
import { PageStart } from '@/components/docs/page-start';
import { currentPageScript } from '@/lib/current-page';
import { buttonVariants } from '@/registry/default/ui/button';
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

const pageId = 'page';

const SkipLink = () => (
  <a
    className={cn(
      buttonVariants({ variant: 'outline' }),
      'fixed start-4 top-4 z-20 not-focus-visible:sr-only'
    )}
    href={`#${pageId}`}
  >
    Skip to the page
  </a>
);

export const DocsShell = ({ tree, children }: ShellProps) => {
  const path = useLocation({
    select: ({ pathname }) => pathname.replace(/\/$/, '').replace('/docs/scenes/', '/docs/'),
  });
  const { sidebarOpen } = rootApi.useLoaderData();

  return (
    <SidebarProvider defaultOpen={sidebarOpen} className="font-sans text-foreground">
      <SkipLink />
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
      <ScriptOnce>{currentPageScript}</ScriptOnce>
      <SidebarInset
        className="min-w-0 p-2 outline-none md:peer-data-[variant=inset]:rounded-3xl"
        id={pageId}
        tabIndex={-1}
      >
        <PageStart />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
};
