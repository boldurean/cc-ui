import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const colors = {
  azure: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  cobalt: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

const Face = ({ initials, color }: { initials: string; color: keyof typeof colors }) => (
  <Avatar>
    <AvatarFallback className={colors[color]}>{initials}</AvatarFallback>
  </Avatar>
);

const changes = [
  {
    who: 'Vasilii Boldurean',
    initials: 'VB',
    color: 'cobalt',
    time: 'Today at 10:02',
    what: 'Next check',
    before: '9 February',
    after: '12 January',
  },
  {
    who: 'Tim Collins',
    initials: 'TC',
    color: 'jade',
    time: '11 December',
    what: 'Power',
    before: '5 kW',
    after: '7 kW',
  },
  {
    who: 'Anthony Quane',
    initials: 'AQ',
    color: 'azure',
    time: '2 July 2025',
    what: 'Place',
    before: 'Hall 2',
    after: 'Hall 1',
  },
] as const;

export function Timeline12() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Changes to rack A4</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {changes.map(({ who, initials, color, time, what, before, after }) => (
            <TimelineItem key={who}>
              <TimelineMarker>
                <Face color={color} initials={initials} />
              </TimelineMarker>
              <TimelineContent className="gap-1">
                <TimelineHeader>
                  <TimelineTitle>{who}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
                <p className="flex flex-wrap gap-x-2 text-sm">
                  <span className="text-muted-foreground">{what}</span>
                  <del className="text-muted-foreground">
                    <span className="sr-only">Before: </span>
                    {before}
                  </del>
                  <ins className="font-medium no-underline">
                    <span className="sr-only">Now: </span>
                    {after}
                  </ins>
                </p>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
    </Card>
  );
}
