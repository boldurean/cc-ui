import { PlusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameHeader,
  CardFrameTitle,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

const warehouses = [
  { name: 'Leeds', place: '12 Canal Road', space: '336 free' },
  { name: 'Bristol', place: '4 Harbour Way', space: '128 free' },
  { name: 'Dublin', place: '90 Quay Street', space: 'Full' },
];

export function Card18() {
  return (
    <CardFrame className="w-full max-w-md">
      <CardFrameHeader>
        <CardFrameTitle>Warehouses</CardFrameTitle>
        <CardFrameDescription>Where parts are stored.</CardFrameDescription>
        <CardFrameAction>
          <Button icon={<PlusIcon aria-hidden="true" />} variant="outline">
            Add
          </Button>
        </CardFrameAction>
      </CardFrameHeader>
      {warehouses.map(({ name, place, space }) => (
        <Card key={name}>
          <CardHeader className="p-4">
            <CardTitle className="text-sm">{name}</CardTitle>
            <CardDescription>{place}</CardDescription>
            <CardAction className="text-muted-foreground text-sm tabular-nums">{space}</CardAction>
          </CardHeader>
        </Card>
      ))}
    </CardFrame>
  );
}
