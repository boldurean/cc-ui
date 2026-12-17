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

// Drawn here, so the scene needs no picture files.
const RackPicture = () => (
  <svg className="w-28 rounded-lg" role="img" viewBox="0 0 112 76">
    <title>The front of rack A7</title>
    <path d="M0 0h112v76H0z" fill="#dce4ee" />
    <path d="M0 64h112v12H0z" fill="#b9c4d3" />
    <rect fill="#2a2f3a" height="62" rx="2" width="40" x="36" y="6" />
    <path
      d="M42 14h28M42 22h28M42 30h28M42 38h28M42 46h28M42 54h28"
      stroke="#4b5364"
      strokeWidth="4"
    />
    <path d="M66 14h2M66 22h2M66 30h2M66 38h2M66 46h2M66 54h2" stroke="#54c664" strokeWidth="2" />
  </svg>
);

const CablePicture = () => (
  <svg className="w-28 rounded-lg fill-none" role="img" viewBox="0 0 112 76">
    <title>Cables at the back of rack A7</title>
    <path d="M0 0h112v76H0z" fill="#1b2230" />
    <path d="M0 16h112M0 38h112M0 60h112" stroke="#39445a" strokeWidth="10" />
    <path
      d="M18 16c0 24 14 18 14 60M40 16c0 24 10 22 8 60M64 16c0 22-8 26-4 60"
      stroke="#527ffb"
      strokeLinecap="round"
      strokeWidth="3"
    />
    <path
      d="M86 16c0 24-14 22-10 60M98 38c0 14-10 16-8 38"
      stroke="#f2c00c"
      strokeLinecap="round"
      strokeWidth="3"
    />
  </svg>
);

const steps = [
  { title: 'Tested, all 12 servers answer', time: 'Yesterday' },
  { title: 'Cables in, front and back', time: '11 December', hasPictures: true },
  { title: 'Servers in, rails checked', time: '10 December' },
];

export function Timeline17() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack A7, built in three steps</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {steps.map(({ title, time, hasPictures }) => (
            <TimelineItem key={title}>
              <TimelineMarker />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
                {hasPictures && (
                  <div className="flex flex-wrap gap-2">
                    <RackPicture />
                    <CablePicture />
                  </div>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
    </Card>
  );
}
