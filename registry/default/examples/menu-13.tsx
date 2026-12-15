'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const order = 'PO-48213';

const facts = [
  { name: 'Supplier', value: 'Hartmann' },
  { name: 'Goes to', value: 'Dublin' },
  { name: 'In the box', value: '240 patch cables' },
  { name: 'Total', value: '€960' },
];

const OrderFacts = () => (
  <dl className="flex flex-col gap-4 border-t p-4">
    {facts.map(({ name, value }) => (
      <div key={name}>
        <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
        <dd className="mt-0.5 font-medium text-sm leading-5">{value}</dd>
      </div>
    ))}
  </dl>
);

export function Menu13() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(order);
    setCopied(true);
  };

  return (
    <div className="w-full max-w-82 overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between gap-4 ps-4 pe-3">
        <p className="flex items-baseline gap-2">
          <span className="font-semibold text-base">{order}</span>
          <span aria-live="polite" className="text-muted-foreground text-sm">
            {copied && 'Copied'}
          </span>
        </p>
        <Menu onOpenChange={(open) => setCopied((before) => before && !open)}>
          <MenuTrigger render={<Button variant="outline" />}>
            Actions
            <ChevronDownIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end" className="w-38">
            <MenuItem>Edit</MenuItem>
            <MenuItem onClick={copy}>Copy</MenuItem>
            <MenuItem>Print</MenuItem>
            <MenuItem>Share</MenuItem>
          </MenuPopup>
        </Menu>
      </div>
      <OrderFacts />
    </div>
  );
}
