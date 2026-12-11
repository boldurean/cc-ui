'use client';

import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

// The handle links a trigger to a card that lives elsewhere in the tree.
const partCard = PreviewCardCreateHandle();

const linkClassName =
  'rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-foreground';

export const PreviewCard2 = () => (
  <>
    <p className="text-muted-foreground text-sm">
      Replace the dock with{' '}
      <PreviewCardTrigger className={linkClassName} handle={partCard} href="#hp-2041">
        HP-2041
      </PreviewCardTrigger>
      .
    </p>

    <PreviewCard handle={partCard}>
      <PreviewCardPopup>
        <div className="flex flex-col gap-1">
          <p className="font-medium">USB-C dock, 100 W</p>
          <p className="text-muted-foreground">12 in stock. Next delivery on 14 December.</p>
        </div>
      </PreviewCardPopup>
    </PreviewCard>
  </>
);
