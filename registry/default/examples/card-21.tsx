import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

export function Card21() {
  return (
    <div className="grid w-full max-w-82 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Core switch, 48 ports</CardTitle>
          <CardDescription>SW-480, €2,900</CardDescription>
        </CardHeader>
        <CardFooter>
          <CardDescription>6 in stock</CardDescription>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Firewall</CardTitle>
          <CardDescription>FW-100, €1,850</CardDescription>
        </CardHeader>
        <CardFooter>
          <CardDescription>3 in stock</CardDescription>
          <Button variant="outline">Add to order</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Docking station</CardTitle>
          <CardDescription>DK-040, €95</CardDescription>
        </CardHeader>
        <CardFooter className="*:flex-1">
          <Button variant="outline">Compare</Button>
          <Button>Add to order</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
