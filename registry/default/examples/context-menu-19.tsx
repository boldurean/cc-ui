'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const steps = [
  { id: 'moving', name: 'On its way' },
  { id: 'arrived', name: 'Arrived' },
  { id: 'checked', name: 'Checked in' },
] as const;

type Step = (typeof steps)[number];
type Delivery = {
  id: string;
  what: string;
  supplier: string;
  price: number;
  step: Step['id'];
  isLate?: boolean;
};

const firstDeliveries: Delivery[] = [
  {
    id: 'PO-48214',
    what: 'Core switch, 48 ports',
    supplier: 'Northlink',
    price: 2900,
    step: 'moving',
  },
  {
    id: 'PO-48213',
    what: 'Rack server, 2U',
    supplier: 'Hartmann',
    price: 5800,
    step: 'moving',
    isLate: true,
  },
  { id: 'PO-48209', what: 'Rack, 42U', supplier: 'Hartmann', price: 1250, step: 'arrived' },
  { id: 'PO-48205', what: 'Firewall', supplier: 'Northlink', price: 1850, step: 'checked' },
];

type ActionsProps = {
  delivery: Delivery;
  onFlag: (isLate: boolean) => void;
  onMove: (step: Step) => void;
};

// One list for both menus: the items of a context menu are the items of a menu.
const DeliveryActions = ({ delivery, onFlag, onMove }: ActionsProps) => (
  <>
    {steps
      .filter(({ id }) => id !== delivery.step)
      .map((step) => (
        <ContextMenuItem key={step.id} onClick={() => onMove(step)}>
          Move to {step.name}
        </ContextMenuItem>
      ))}
    <ContextMenuLinkItem href={`#${delivery.id}`}>Open the order</ContextMenuLinkItem>
    {delivery.step === 'moving' && (
      <>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={delivery.isLate ?? false} onCheckedChange={onFlag}>
          Flag as late
        </ContextMenuCheckboxItem>
      </>
    )}
  </>
);

type CardProps = ActionsProps & { isMoved: boolean };

// The same actions for people without a right click: touch, keyboard, or a trackpad.
// A moved card is a new one in its column, so it takes the focus back.
const MoreButton = ({ isMoved, ...props }: CardProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${props.delivery.id}`}
          autoFocus={isMoved}
          className="absolute end-2 top-2 text-muted-foreground"
          size="icon-sm"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-46">
      <DeliveryActions {...props} />
    </MenuPopup>
  </Menu>
);

const DeliveryCard = (props: CardProps) => {
  const { id, what, supplier, price, step, isLate } = props.delivery;

  return (
    <FramePanel className="overflow-hidden p-0 has-data-popup-open:bg-[color-mix(in_srgb,var(--background),var(--primary)_4%)]">
      <ContextMenu>
        <ContextMenuTrigger className="flex select-none flex-col px-4 py-3 text-sm leading-5">
          <p className="flex items-center gap-2 pe-7 font-medium">
            <a
              className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={`#${id}`}
            >
              {id}
            </a>
            {isLate && step === 'moving' && <Badge variant="warning">Late</Badge>}
          </p>
          <p>{what}</p>
          <p className="mt-3 flex justify-between gap-3 text-muted-foreground">
            {supplier}
            <span className="font-medium text-foreground tabular-nums">
              €{price.toLocaleString('en')}
            </span>
          </p>
        </ContextMenuTrigger>
        <ContextMenuPopup aria-label={`Actions for ${id}`} className="w-46">
          <DeliveryActions {...props} />
        </ContextMenuPopup>
      </ContextMenu>
      <MoreButton {...props} />
    </FramePanel>
  );
};

type ColumnProps = {
  name: string;
  deliveries: Delivery[];
  movedId: string;
  onFlag: (id: string, isLate: boolean) => void;
  onMove: (id: string, step: Step) => void;
};

const Column = ({ name, deliveries, movedId, onFlag, onMove }: ColumnProps) => (
  <Frame>
    <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
      <FrameTitle>{name}</FrameTitle>
      <p className="text-muted-foreground text-sm tabular-nums">{deliveries.length}</p>
    </FrameHeader>
    {/* Room for two cards, so a move from one column to the next changes no height. */}
    <ul aria-label={name} className="flex @lg:min-h-50 flex-col gap-1">
      {deliveries.map((delivery) => (
        <li key={delivery.id}>
          <DeliveryCard
            delivery={delivery}
            isMoved={delivery.id === movedId}
            onFlag={(isLate) => onFlag(delivery.id, isLate)}
            onMove={(step) => onMove(delivery.id, step)}
          />
        </li>
      ))}
      {deliveries.length === 0 && (
        <li className="m-auto py-5 text-muted-foreground text-sm">No deliveries</li>
      )}
    </ul>
  </Frame>
);

export function ContextMenu19() {
  const [deliveries, setDeliveries] = useState(firstDeliveries);
  const [movedId, setMovedId] = useState('');
  const [note, setNote] = useState('Right-click a delivery or press ⋯');

  const change = (id: string, changes: Partial<Delivery>, words: string) => {
    setDeliveries(deliveries.map((other) => (other.id === id ? { ...other, ...changes } : other)));
    setNote(`${id} ${words}`);
  };
  const move = (id: string, step: Step) => {
    setMovedId(id);
    change(id, { step: step.id }, `is now in ${step.name}`);
  };
  const flag = (id: string, isLate: boolean) =>
    change(id, { isLate }, isLate ? 'is flagged as late' : 'is no longer late');

  return (
    <div className="@container flex w-full max-w-2xl flex-col gap-3">
      <div className="grid @lg:grid-cols-3 gap-3">
        {steps.map((step) => (
          <Column
            deliveries={deliveries.filter((delivery) => delivery.step === step.id)}
            key={step.id}
            movedId={movedId}
            name={step.name}
            onFlag={flag}
            onMove={move}
          />
        ))}
      </div>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
    </div>
  );
}
