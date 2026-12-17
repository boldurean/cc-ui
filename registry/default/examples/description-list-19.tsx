import { Badge } from '@/registry/default/ui/badge';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

export function DescriptionList19() {
  return (
    <p className="max-w-md text-sm leading-6">
      The second power supply of{' '}
      <PreviewCard>
        <PreviewCardTrigger
          className="font-medium underline underline-offset-4"
          href="#core-switch-1"
        >
          core switch 1
        </PreviewCardTrigger>
        <PreviewCardPopup className="w-76">
          <div className="flex w-full flex-col gap-1">
            <p className="font-semibold text-sm">Core switch 1</p>
            <DescriptionList className="[--label-width:--spacing(24)]">
              <DescriptionItem>
                <DescriptionLabel>State</DescriptionLabel>
                <DescriptionValue>
                  <Badge className="-my-1" variant="success">
                    Running
                  </Badge>
                </DescriptionValue>
              </DescriptionItem>
              <DescriptionItem>
                <DescriptionLabel>Address</DescriptionLabel>
                <DescriptionValue>10.4.0.1</DescriptionValue>
              </DescriptionItem>
              <DescriptionItem>
                <DescriptionLabel>Last restart</DescriptionLabel>
                <DescriptionValue>Today at 02:10</DescriptionValue>
              </DescriptionItem>
            </DescriptionList>
          </div>
        </PreviewCardPopup>
      </PreviewCard>{' '}
      restarts every night at 02:10. Tim Collins looks at it on Thursday.
    </p>
  );
}
