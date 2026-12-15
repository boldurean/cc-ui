import { Link } from '@tanstack/react-router';
import type * as PageTree from 'fumadocs-core/page-tree';
import { BrandMark, useNavigationBusy } from '@/components/docs/brand';
import { useUnreadChanges } from '@/components/docs/changes';
import { useSearch } from '@/components/docs/providers';
import { ThemeSwitch } from '@/components/docs/theme-switch';
import { githubRepo } from '@/lib/shared';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';
import { groupsOf } from '@/components/docs/tree';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/registry/default/ui/sidebar';
import { SearchIcon } from 'lucide-react';
import { cn } from 'cn';

const splatOf = (url: string) => url.replace(/^\/docs\/?/, '');

export const Brand = () => {
  const busy = useNavigationBusy();

  return (
    <Link to="/" className="flex h-9 items-center gap-2.5 px-2.5">
      <BrandMark busy={busy} className="size-7" />
      <span className="text-[17px] leading-[22px] font-semibold text-foreground">CC UI</span>
    </Link>
  );
};

// Drawn as our InputGroup, so it reads as the search field it opens. A button over the whole
// field takes the click and the keyboard, and the group shows its focus ring.
export const SearchTrigger = ({ className }: { className?: string }) => {
  const { setOpen } = useSearch();

  return (
    <InputGroup className={cn('cursor-text', className)}>
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput readOnly tabIndex={-1} aria-hidden="true" placeholder="Search" />
      <InputGroupAddon align="inline-end">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
      <button
        type="button"
        aria-label="Search the docs"
        onClick={() => setOpen(true)}
        className="absolute inset-0 cursor-text rounded-[inherit] outline-none"
      />
    </InputGroup>
  );
};

// One link in the sidebar. On a phone the sidebar is a sheet, so a pick closes it. `fresh` is how
// many things on that page the reader has not seen.
type NavLinkProps = { page: PageTree.Item; active: boolean; fresh?: number };

const NavLink = ({ page, active, fresh = 0 }: NavLinkProps) => {
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        className="focus-visible:ring-inset data-[active=true]:font-semibold data-[active=true]:text-docs-ink"
        render={
          <Link
            to="/docs/$"
            params={{ _splat: splatOf(page.url) }}
            // Exact, or /docs (Introduction) counts as active on every page below it.
            activeOptions={{ exact: true }}
            aria-current={active ? 'page' : undefined}
            onClick={() => setOpenMobile(false)}
          />
        }
      >
        {page.name}
        {fresh > 0 ? <span className="sr-only">, {fresh} new</span> : null}
      </SidebarMenuButton>
      {fresh > 0 ? (
        <SidebarMenuBadge aria-hidden="true">
          <Badge variant="cobalt" className="tabular-nums">
            {fresh}
          </Badge>
        </SidebarMenuBadge>
      ) : null}
    </SidebarMenuItem>
  );
};

const ChangelogLink = (props: Omit<NavLinkProps, 'fresh'>) => (
  <NavLink {...props} fresh={useUnreadChanges()} />
);

const changelogUrl = '/docs/changelog';

// The focus ring is drawn inside each item, so the scrolling list never clips it.
export const DocsNav = ({ nodes, path }: { nodes: PageTree.Node[]; path: string }) =>
  groupsOf(nodes).map(({ key, label, pages }) => (
    <SidebarGroup key={key}>
      {label ? (
        <SidebarGroupLabel className="text-[13px] font-semibold text-foreground">
          {label}
        </SidebarGroupLabel>
      ) : null}
      <SidebarMenu>
        {pages.map((page) => {
          const Item = page.url === changelogUrl ? ChangelogLink : NavLink;
          return <Item key={page.url} page={page} active={page.url === path} />;
        })}
      </SidebarMenu>
    </SidebarGroup>
  ));

// GitHub's mark, for the public repository.
const GitHubMark = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

const GitHubLink = () => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          variant="ghost"
          size="icon-sm"
          nativeButton={false}
          className="text-muted-foreground"
          render={({ children, ...props }) => (
            <a
              {...props}
              href={githubRepo}
              target="_blank"
              rel="noreferrer"
              aria-label="CC UI on GitHub"
            >
              {children}
            </a>
          )}
        />
      }
    >
      <GitHubMark />
    </TooltipTrigger>
    <TooltipPopup>CC UI on GitHub</TooltipPopup>
  </Tooltip>
);

export const NavFooter = () => (
  <div className="flex items-center justify-between border-t p-2.5">
    <ThemeSwitch />
    <GitHubLink />
  </div>
);
