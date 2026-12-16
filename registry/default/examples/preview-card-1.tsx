import { CornerUpLeftIcon, StarIcon } from 'lucide-react';
import { buttonVariants } from '@/registry/default/ui/button';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

export function PreviewCard1() {
  return (
    <PreviewCard>
      <PreviewCardTrigger className={buttonVariants({ variant: 'link' })} href="#orders-api">
        orders-api
      </PreviewCardTrigger>
      <PreviewCardPopup>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h4 className="font-medium text-sm">orders-api</h4>
            <p className="text-muted-foreground text-sm">
              The service behind every order: create, track and export them.
            </p>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground text-xs">
            <div className="flex items-center gap-1">
              <span aria-hidden="true" className="size-2 rounded-full bg-blue-500" />
              <span>TypeScript</span>
            </div>
            <div className="flex items-center gap-1">
              <StarIcon className="size-3" />
              <span>214</span>
            </div>
            <div className="flex items-center gap-1">
              <CornerUpLeftIcon className="size-3" />
              <span>37</span>
            </div>
          </div>
        </div>
      </PreviewCardPopup>
    </PreviewCard>
  );
}
