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
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const parts = [
  { name: 'Patch cable, 3 m', id: 'PC-204', pieces: 160 },
  { name: 'Fiber cable, 3 m', id: 'FC-210', pieces: 40 },
  { name: 'Power cable set', id: 'PW-112', pieces: 24 },
];

const total = parts.reduce((sum, { pieces }) => sum + pieces, 0);

const FoldedSteps = () => (
  <Menu>
    <MenuTrigger
      aria-label="Show the steps in between"
      render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
    >
      <BreadcrumbEllipsis />
    </MenuTrigger>
    <MenuPopup align="start">
      <MenuLinkItem href="#dublin">Dublin</MenuLinkItem>
      <MenuLinkItem href="#hall-2">Hall 2</MenuLinkItem>
      {/* A phone has no room for this step, so it moves in here. */}
      <MenuLinkItem className="sm:hidden" href="#warehouse">
        Warehouse
      </MenuLinkItem>
    </MenuPopup>
  </Menu>
);

const Path = () => (
  <Breadcrumb className="flex min-h-12 items-center px-4 py-2">
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#sites">Sites</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <FoldedSteps />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem className="max-sm:hidden">
        <BreadcrumbLink href="#warehouse">Warehouse</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="max-sm:hidden" />
      <BreadcrumbItem>
        <BreadcrumbPage>Shelf B4</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

export function Breadcrumb4() {
  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <Path />
      <div className="flex items-center justify-between gap-4 border-t px-4 py-4">
        <p className="font-bold font-heading text-xl leading-7">Shelf B4</p>
        <p className="text-muted-foreground text-sm">{total} pieces</p>
      </div>
      <ul className="text-sm">
        {parts.map(({ name, id, pieces }) => (
          <li className="flex items-center gap-4 border-t px-4 py-3.5" key={id}>
            <p className="min-w-0 flex-1 font-medium leading-5">{name}</p>
            <p className="w-20 text-muted-foreground leading-5 @max-sm:hidden">{id}</p>
            <p className="w-12 text-right font-medium tabular-nums leading-5">{pieces}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
