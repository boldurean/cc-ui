'use client';

import { HardDriveIcon, NetworkIcon, SaveIcon, ThermometerIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const alerts = [
  {
    id: 'disk',
    icon: HardDriveIcon,
    title: 'Disk 4 failed',
    place: 'Server 2, Dublin',
    events: [
      { title: 'Disk 4 is slow', time: '07:31' },
      { title: 'Disk 4 stopped', time: '07:52' },
      { title: 'The other nine carry on', time: '07:52' },
    ],
  },
  {
    id: 'warm',
    icon: ThermometerIcon,
    title: 'Room 2 is too warm',
    place: 'Leeds',
    events: [
      { title: '26 °C, the limit is 27 °C', time: '08:05' },
      { title: '28 °C', time: '08:20' },
      { title: 'The second cooler started', time: '08:21' },
    ],
  },
  {
    id: 'line',
    icon: NetworkIcon,
    title: 'Line to Cork is down',
    place: 'Cork',
    events: [
      { title: 'No answer from Cork', time: '08:44' },
      { title: 'The spare line took over', time: '08:45' },
    ],
  },
  {
    id: 'backup',
    icon: SaveIcon,
    title: 'Backup did not finish',
    place: 'Server 7, Bristol',
    events: [
      { title: 'Backup started', time: '02:00' },
      { title: 'No space left', time: '03:17' },
    ],
  },
];

type Alert = (typeof alerts)[number];
type RowProps = { alert: Alert; isOpen: boolean; isTaken: boolean; onOpen: () => void };

const Row = ({ alert: { icon: Icon, title, place }, isOpen, isTaken, onOpen }: RowProps) => (
  <button
    aria-current={isOpen ? 'true' : undefined}
    aria-label={`${title}, ${place}`}
    className="flex w-full items-center gap-2.5 rounded-lg p-2 text-start text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring aria-[current=true]:bg-accent"
    onClick={onOpen}
    type="button"
  >
    <Icon
      className={`size-5 shrink-0 ${isTaken ? 'text-muted-foreground' : 'text-destructive-foreground'}`}
    />
    <span className="min-w-0 flex-1 group-data-collapsed/resizable-panel:hidden">
      <span className="block truncate font-medium">{title}</span>
      <span className="block truncate text-muted-foreground text-xs">{place}</span>
    </span>
  </button>
);

export function Resizable5() {
  const list = useResizablePanel({
    collapsedSize: 50,
    defaultSize: 240,
    maxSize: 340,
    minSize: 180,
  });
  const [openId, setOpenId] = useState('disk');
  const [taken, setTaken] = useState(['backup']);
  const open = alerts.find(({ id }) => id === openId);
  const isTaken = taken.includes(openId);

  return (
    <ResizablePanelGroup className="@lg/resizable:h-72">
      <ResizablePanel className="gap-0.5 p-1.5" panel={list}>
        {alerts.map((alert) => (
          <Row
            alert={alert}
            isOpen={alert.id === openId}
            isTaken={taken.includes(alert.id)}
            key={alert.id}
            onOpen={() => setOpenId(alert.id)}
          />
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the alert list" panel={list} />
      <ResizablePanel className="p-5" minSize={260}>
        <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{open?.title}</h3>
          {isTaken ? (
            <Badge variant="success">You take care of it</Badge>
          ) : (
            <Button onClick={() => setTaken([...taken, openId])} variant="outline">
              Take it
            </Button>
          )}
        </div>
        <Timeline>
          {open?.events.map(({ title, time }) => (
            <TimelineItem key={title}>
              <TimelineMarker />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
