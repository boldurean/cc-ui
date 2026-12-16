import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Loader } from '@/registry/default/ui/loader';

export function Loader6() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Dublin</CardTitle>
        <CardDescription>8 Dock Road, open until 16:00</CardDescription>
      </CardHeader>
      <CardPanel className="grid min-h-44 place-items-center">
        <Loader label="Getting the floor plan" showLabel />
      </CardPanel>
    </Card>
  );
}
