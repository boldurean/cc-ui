import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

export function DescriptionList4() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order PO-48213</CardTitle>
        <CardAction>
          <Badge variant="info">On its way</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          <DescriptionItem>
            <DescriptionLabel>Supplier</DescriptionLabel>
            <DescriptionValue>
              <a className="underline underline-offset-4" href="#hartmann">
                Hartmann
              </a>
            </DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Ordered by</DescriptionLabel>
            <DescriptionValue>
              <span className="flex items-center gap-2">
                <Avatar className="-my-1 size-6 text-[0.625rem]">
                  <AvatarFallback className="bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
                    FC
                  </AvatarFallback>
                </Avatar>
                Fergal Coffey
              </span>
            </DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>What</DescriptionLabel>
            <DescriptionValue>2 rack servers, 1U</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Arrives</DescriptionLabel>
            <DescriptionValue>Thursday 17 December</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Delivery to</DescriptionLabel>
            <DescriptionValue>Dublin, Hall 1</DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </CardPanel>
    </Card>
  );
}
