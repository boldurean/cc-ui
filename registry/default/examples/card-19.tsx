import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

export function Card19() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server room</CardTitle>
        <CardDescription>Hall 1, Dublin</CardDescription>
      </CardHeader>
      <CardPanel className="text-sm">
        Cooling keeps 21 °C all year. People with a blue badge can open the door at any hour.
      </CardPanel>
    </Card>
  );
}
