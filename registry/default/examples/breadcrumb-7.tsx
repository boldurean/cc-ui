import { FileTextIcon } from 'lucide-react';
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

const fileName = 'Packing list for 240 patch cables, Hartmann to Dublin.pdf';

const facts = [
  { name: 'Size', value: '96 KB' },
  { name: 'Added', value: 'Today, 9:12' },
  { name: 'By', value: 'Vasilii Boldurean' },
];

// The start says what it is and the end says which one, so only the middle goes.
const cutMiddle = (name: string, start = 7, end = 10) =>
  name.length <= start + end ? name : `${name.slice(0, start)}…${name.slice(-end)}`;

const FoldedStep = () => (
  <Menu>
    <MenuTrigger
      aria-label="Show the step in between"
      render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
    >
      <BreadcrumbEllipsis />
    </MenuTrigger>
    <MenuPopup align="start">
      <MenuLinkItem href="#PO-48213">PO-48213</MenuLinkItem>
    </MenuPopup>
  </Menu>
);

const Path = () => (
  <Breadcrumb className="flex min-h-12 items-center px-4 py-2">
    <BreadcrumbList className="@max-xs:gap-0.5 sm:gap-1.5">
      <BreadcrumbItem>
        <BreadcrumbLink href="#files">Files</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem className="@max-xs:hidden">
        <BreadcrumbLink href="#PO-48213">PO-48213</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbItem className="@xs:hidden">
        <FoldedStep />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>
          <span aria-hidden="true">{cutMiddle(fileName)}</span>
          <span className="sr-only">{fileName}</span>
        </BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

export function Breadcrumb7() {
  return (
    <div className="@container w-full max-w-82 rounded-2xl border bg-background shadow-xs/5">
      <Path />
      <div className="border-t p-4">
        <span className="grid size-10 place-items-center rounded-lg bg-muted">
          <FileTextIcon aria-hidden="true" className="size-5 opacity-80" />
        </span>
        <p className="mt-3 font-semibold text-base leading-5.5">{fileName}</p>
      </div>
      <dl className="text-sm leading-5">
        {facts.map(({ name, value }) => (
          <div className="flex justify-between gap-4 border-t px-4 py-2.5" key={name}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-2 border-t px-4 py-3 *:flex-1">
        <Button variant="outline">Download</Button>
        <Button variant="outline">Print</Button>
      </div>
    </div>
  );
}
