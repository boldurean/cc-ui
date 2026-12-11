'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  type PreviewCardPrimitive,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const partCard = PreviewCardCreateHandle();

const linkClassName =
  'rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-foreground';

const parts = [
  { id: 'part-dock', name: 'USB-C dock, 100 W', number: 'HP-2041', stock: '12 in stock.' },
  { id: 'part-monitor', name: 'Monitor, 27 inch', number: 'DL-2724', stock: '3 in stock.' },
  { id: 'part-keyboard', name: 'Keyboard, UK layout', number: 'LG-0510', stock: 'Out of stock.' },
];

const findPart = (id: string | null) => parts.find((part) => part.id === id);

const PartLink = ({ id }: { id: string }) => (
  <PreviewCardTrigger className={linkClassName} handle={partCard} href={`#${id}`} id={id}>
    {findPart(id)?.number}
  </PreviewCardTrigger>
);

export const PreviewCard3 = () => {
  const [open, setOpen] = useState(false);
  const [triggerId, setTriggerId] = useState<string | null>(null);
  const part = findPart(triggerId);

  // Keep the last trigger while the card closes, so its facts stay during the fade.
  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: PreviewCardPrimitive.Root.ChangeEventDetails
  ) => {
    setOpen(nextOpen);
    setTriggerId((current) => eventDetails.trigger?.id ?? current);
  };

  const previewMonitor = () => {
    setTriggerId('part-monitor');
    setOpen(true);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-muted-foreground text-sm">
        The desk kit holds <PartLink id="part-dock" />, <PartLink id="part-monitor" /> and{' '}
        <PartLink id="part-keyboard" />.
      </p>
      <Button onClick={previewMonitor} size="sm" variant="outline">
        Preview the monitor
      </Button>

      <PreviewCard
        handle={partCard}
        onOpenChange={handleOpenChange}
        open={open}
        triggerId={triggerId}
      >
        <PreviewCardPopup>
          <div className="flex flex-col gap-1">
            <p className="font-medium">{part?.name}</p>
            <p className="text-muted-foreground">{part?.stock}</p>
          </div>
        </PreviewCardPopup>
      </PreviewCard>
    </div>
  );
};
