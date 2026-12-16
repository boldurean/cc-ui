import { PackageIcon, ScanBarcodeIcon, WarehouseIcon } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';

const facts = [
  { name: 'in stock', value: 6 },
  { name: 'used a week', value: 2 },
  { name: 'weeks left', value: 3 },
];

// On the smallest phones only the words stay, so the path keeps to one line.
const stepClassName =
  'inline-flex items-center gap-1.5 [&_svg]:size-3.5 [&_svg]:shrink-0 @max-xs:[&_svg]:hidden';

const Path = () => (
  <Breadcrumb>
    <BreadcrumbList className="@max-sm:gap-1">
      <BreadcrumbItem>
        <BreadcrumbLink className={stepClassName} href="#dublin">
          <WarehouseIcon aria-hidden="true" />
          Dublin
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink className={stepClassName} href="#parts">
          <PackageIcon aria-hidden="true" />
          Parts
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage className={stepClassName}>
          <ScanBarcodeIcon aria-hidden="true" />
          SSD, 960 GB
        </BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

export function Breadcrumb6() {
  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="p-5 @max-sm:p-4">
        <Path />
        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div>
            <p className="font-bold font-heading text-2xl leading-8">SSD, 960 GB</p>
            <p className="mt-1 text-muted-foreground text-sm">SD-018, for the servers in hall 2</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Edit</Button>
            <Button>Order more</Button>
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-3 rounded-xl border @max-sm:mt-5">
          {facts.map(({ name, value }) => (
            <div
              className="flex flex-col-reverse justify-end gap-1 border-s p-4 first:border-s-0 @max-sm:p-2.5"
              key={name}
            >
              <dt className="text-muted-foreground text-sm @max-sm:text-xs">{name}</dt>
              <dd className="font-bold text-xl tabular-nums leading-7">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
