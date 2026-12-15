import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

// A card is a gray surface, so its button is a white plate: outline. A secondary gray wash
// would melt into the card.
export const ButtonCard = () => (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>Dublin is near capacity</CardTitle>
      <CardDescription>Bay 3 is 92% full. New transfers wait for the next slot.</CardDescription>
      <CardAction>
        <Button variant="outline">View bays</Button>
      </CardAction>
    </CardHeader>
  </Card>
);
