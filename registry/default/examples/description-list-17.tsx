import { MapPinIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionNote,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

export function DescriptionList17() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Visit on 17 December</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          <DescriptionItem>
            <DescriptionLabel>When</DescriptionLabel>
            <DescriptionValue>9:00 to 11:30</DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Where</DescriptionLabel>
            <DescriptionValue>
              Harbour Road 12
              <DescriptionNote>Gate 2, ask for the server room</DescriptionNote>
            </DescriptionValue>
          </DescriptionItem>
          <DescriptionItem>
            <DescriptionLabel>Who comes</DescriptionLabel>
            <DescriptionValue>
              <span className="flex items-center gap-2">
                <Avatar className="-my-1 size-6 text-[0.625rem]">
                  <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
                    TC
                  </AvatarFallback>
                </Avatar>
                Tim Collins
              </span>
            </DescriptionValue>
          </DescriptionItem>
        </DescriptionList>
      </CardPanel>
      <CardFooter>
        <CardDescription>40 minutes from Dublin</CardDescription>
        <Button icon={<MapPinIcon />} variant="outline">
          Open the map
        </Button>
      </CardFooter>
    </Card>
  );
}
