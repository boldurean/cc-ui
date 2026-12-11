import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

export const PartLink = () => (
  <PreviewCard>
    <PreviewCardTrigger href="/parts/hp-2041">HP-2041</PreviewCardTrigger>
    <PreviewCardPopup>
      <div className="flex flex-col gap-1">
        <p className="font-medium">USB-C dock, 100 W</p>
        <p className="text-muted-foreground">12 in stock. Next delivery on 14 December.</p>
      </div>
    </PreviewCardPopup>
  </PreviewCard>
);
