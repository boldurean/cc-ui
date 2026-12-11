import { PlusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardFrame,
  CardFrameAction,
  CardFrameDescription,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from '@/registry/default/ui/card';

export const WarehousesCard = () => (
  <CardFrame>
    <CardFrameHeader>
      <CardFrameTitle>Warehouses</CardFrameTitle>
      <CardFrameDescription>Where parts are stored and shipped from.</CardFrameDescription>
      <CardFrameAction>
        <Button variant="outline" icon={<PlusIcon aria-hidden="true" />}>
          Add warehouse
        </Button>
      </CardFrameAction>
    </CardFrameHeader>
    <Card>
      <CardPanel>Leeds, Bristol and Dublin</CardPanel>
    </Card>
  </CardFrame>
);
