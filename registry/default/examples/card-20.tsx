import { EllipsisIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

export function Card20() {
  return (
    <div className="grid w-full max-w-82 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Rack A4</CardTitle>
          <CardDescription>12 servers, 2 switches</CardDescription>
          <CardAction>
            <Button variant="outline">Open</Button>
          </CardAction>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Rack B4</CardTitle>
          <CardDescription>28 of 42 units used</CardDescription>
          <CardAction>
            <Badge variant="success">Running</Badge>
          </CardAction>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Rack C2</CardTitle>
          <CardDescription>Waits for its servers</CardDescription>
          <CardAction>
            <Button aria-label="Actions for rack C2" size="icon-sm" variant="ghost">
              <EllipsisIcon aria-hidden="true" />
            </Button>
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  );
}
