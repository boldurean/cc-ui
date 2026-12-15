'use client';

import type { ComponentType } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const orderCard = PreviewCardCreateHandle<ComponentType>();

const linkClassName =
  'rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-foreground';

const OrderFacts = () => (
  <div className="flex flex-col gap-1">
    <p className="font-medium">Order 4821</p>
    <p className="text-muted-foreground">Ships on 12 December.</p>
  </div>
);

const PersonFacts = () => (
  <div className="flex items-center gap-3">
    <Avatar>
      <AvatarFallback>VB</AvatarFallback>
    </Avatar>
    <div className="flex flex-col">
      <p className="font-medium">Vasilii Boldurean</p>
      <p className="text-muted-foreground">Site lead, Dublin</p>
    </div>
  </div>
);

const PartFacts = () => (
  <div className="flex flex-col gap-1">
    <p className="font-medium">USB-C dock, 100 W</p>
    <p className="text-muted-foreground">
      Two screens, one cable to the laptop. 12 in stock in the north warehouse, the next delivery on
      14 December.
    </p>
  </div>
);

export const PreviewCard4 = () => (
  <>
    <p className="max-w-sm text-balance text-center text-muted-foreground text-sm">
      <PreviewCardTrigger
        className={linkClassName}
        handle={orderCard}
        href="#order-4821"
        payload={OrderFacts}
      >
        Order 4821
      </PreviewCardTrigger>{' '}
      for{' '}
      <PreviewCardTrigger
        className={linkClassName}
        handle={orderCard}
        href="#vasilii-boldurean"
        payload={PersonFacts}
      >
        Vasilii Boldurean
      </PreviewCardTrigger>{' '}
      brings the{' '}
      <PreviewCardTrigger
        className={linkClassName}
        handle={orderCard}
        href="#hp-2041"
        payload={PartFacts}
      >
        USB-C dock
      </PreviewCardTrigger>
      .
    </p>

    <PreviewCard handle={orderCard}>
      {({ payload: Payload }) => (
        <PreviewCardPopup>{Payload !== undefined && <Payload />}</PreviewCardPopup>
      )}
    </PreviewCard>
  </>
);
