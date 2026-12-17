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
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineNote,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const colors = {
  ember: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  iris: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

const Face = ({ initials, color }: { initials: string; color: keyof typeof colors }) => (
  <Avatar>
    <AvatarFallback className={colors[color]}>{initials}</AvatarFallback>
  </Avatar>
);

export function Timeline7() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>T-2041, broken disk</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          <TimelineItem>
            <TimelineMarker>
              <Face color="iris" initials="ML" />
            </TimelineMarker>
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Michael Lever took the ticket</TimelineTitle>
                <TimelineTime>08:05</TimelineTime>
              </TimelineHeader>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <Face color="jade" initials="TC" />
            </TimelineMarker>
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Tim Collins</TimelineTitle>
                <TimelineTime>09:12</TimelineTime>
              </TimelineHeader>
              <p className="rounded-xl bg-muted p-3">
                The red light is on disk 4. I can swap it on Thursday, when I am in Hall 1 anyway.
              </p>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker>
              <Face color="ember" initials="FC" />
            </TimelineMarker>
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Fergal Coffey ordered a disk</TimelineTitle>
                <TimelineTime>09:40</TimelineTime>
              </TimelineHeader>
              <TimelineNote>SSD, 960 GB, from the stock in Leeds</TimelineNote>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </CardPanel>
      <CardFooter>
        <CardDescription>Open for 2 hours</CardDescription>
        <Button>Reply</Button>
      </CardFooter>
    </Card>
  );
}
