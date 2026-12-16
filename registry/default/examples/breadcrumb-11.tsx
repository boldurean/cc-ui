'use client';

import { CheckIcon, ChevronsUpDownIcon, PackageIcon } from 'lucide-react';
import { type MouseEvent, useRef, useState } from 'react';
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
import {
  Menu,
  MenuLinkItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const pages = ['Quote', 'Delivery', 'Invoice'] as const;

type Page = (typeof pages)[number];

const boxes = [
  { number: 1, came: 'Today, 8:15' },
  { number: 2, came: 'Today, 8:15' },
  { number: 3, came: 'Today, 14:20' },
  { number: 4, came: 'Today, 14:20' },
];

const pieces = 80;
const price = 12.5;
const total = `€${(pieces * price).toLocaleString('en')}`;

const facts = {
  Quote: { Price: `€${price.toFixed(2)} each`, Total: total, 'Agreed by': 'Fergal Coffey' },
  Invoice: { Number: 'INV-3120', Total: total, 'Pay by': '14 January 2027' },
};

// These pages are outside of this piece, so a press stays here.
const stay = (event: MouseEvent) => event.preventDefault();

const FoldedStep = () => (
  <>
    <BreadcrumbItem className="@xs:hidden">
      <Menu>
        <MenuTrigger
          aria-label="Show the step in between"
          render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
        >
          <BreadcrumbEllipsis />
        </MenuTrigger>
        <MenuPopup align="start">
          <MenuLinkItem href="#po-48207" onClick={stay}>
            PO-48207
          </MenuLinkItem>
        </MenuPopup>
      </Menu>
    </BreadcrumbItem>
    <BreadcrumbSeparator className="@xs:hidden" />
  </>
);

type PickProps = { page: Page; allIn: boolean; onPick: (page: Page) => void };

const PageMenu = ({ page, allIn, onPick }: PickProps) => (
  <Menu>
    <MenuTrigger
      aria-label="Change the page"
      render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
    >
      <ChevronsUpDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="min-w-60">
      <MenuRadioGroup onValueChange={onPick} value={page}>
        {pages.map((name) => {
          const waits = name === 'Invoice' && !allIn;

          return (
            <MenuRadioItem className="pe-2" closeOnClick disabled={waits} key={name} value={name}>
              <span className="flex justify-between gap-4">
                {name}
                {waits && <span className="text-muted-foreground">Starts after delivery</span>}
              </span>
            </MenuRadioItem>
          );
        })}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

const Trail = (props: PickProps) => (
  <Breadcrumb>
    <BreadcrumbList className="@max-xs:gap-1">
      <BreadcrumbItem>
        <BreadcrumbLink href="#orders" onClick={stay}>
          Orders
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem className="@max-xs:hidden">
        <BreadcrumbLink href="#po-48207" onClick={stay}>
          PO-48207
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="@max-xs:hidden" />
      <FoldedStep />
      <BreadcrumbItem>
        <BreadcrumbPage>{props.page}</BreadcrumbPage>
        <PageMenu {...props} />
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

type BoxProps = { box: (typeof boxes)[number]; isIn: boolean };

const Box = ({ box: { number, came }, isIn }: BoxProps) => (
  <li
    className={`rounded-lg border p-3 ${isIn ? 'bg-background' : 'border-input border-dashed text-muted-foreground'}`}
  >
    <span className="flex h-5 items-center justify-between">
      <PackageIcon aria-hidden="true" className="size-5 opacity-80" />
      {isIn && (
        <CheckIcon
          aria-hidden="true"
          className="size-4 text-success-foreground"
          strokeWidth={2.5}
        />
      )}
    </span>
    <p className="mt-3 font-medium text-sm leading-5">Box {number}</p>
    <p className="text-muted-foreground text-xs leading-4">
      <span className="sr-only">{isIn ? 'Came in ' : 'Comes on '}</span>
      {isIn ? came : 'Thursday'}
    </p>
  </li>
);

type DeliveryProps = { count: number; onBook: () => void; onInvoice: () => void };

const Delivery = ({ count, onBook, onInvoice }: DeliveryProps) => {
  const allIn = count === boxes.length;

  return (
    <>
      <ul aria-label="Boxes" className="grid grid-cols-4 gap-2 @max-sm:grid-cols-2">
        {boxes.map((box) => (
          <Box box={box} isIn={box.number <= count} key={box.number} />
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          {allIn ? 'The invoice is ready' : 'The truck comes back on Thursday'}
        </p>
        <Button onClick={allIn ? onInvoice : onBook} size="sm" variant="outline">
          {allIn ? 'Open invoice' : 'Book in a box'}
        </Button>
      </div>
    </>
  );
};

const Facts = ({ page }: { page: keyof typeof facts }) => (
  <dl className="rounded-lg border bg-background text-sm leading-5">
    {Object.entries(facts[page]).map(([name, value]) => (
      <div className="flex justify-between gap-4 border-t px-4 py-3 first:border-t-0" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd className="text-end font-medium">{value}</dd>
      </div>
    ))}
  </dl>
);

export function Breadcrumb11() {
  const [page, setPage] = useState<Page>('Delivery');
  const [count, setCount] = useState(2);
  const title = useRef<HTMLParagraphElement>(null);

  const notes = {
    Quote: '80 rail kits, 1U from Hartmann',
    Delivery: `${count} of ${boxes.length} boxes are in, 80 rail kits for Cork`,
    Invoice: '80 rail kits, 1U from Hartmann',
  };

  // The button goes away with the page, so the focus moves to the title.
  const openInvoice = () => {
    setPage('Invoice');
    title.current?.focus({ preventScroll: true });
  };

  return (
    <div className="@container w-full max-w-md overflow-hidden rounded-2xl border bg-background">
      <div className="border-b p-5 @max-xs:p-4">
        <Trail allIn={count === boxes.length} onPick={setPage} page={page} />
        <p
          className="mt-4 font-bold font-heading text-xl leading-7 outline-none"
          ref={title}
          tabIndex={-1}
        >
          {page}
        </p>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {notes[page]}
        </p>
      </div>
      <div className="min-h-45.5 bg-muted/72 p-5 @max-sm:min-h-74 @max-xs:p-4">
        {page === 'Delivery' ? (
          <Delivery count={count} onBook={() => setCount(count + 1)} onInvoice={openInvoice} />
        ) : (
          <Facts page={page} />
        )}
      </div>
    </div>
  );
}
