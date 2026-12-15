import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

export function Card5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Shelf space, Leeds</CardTitle>
        <CardAction className="font-semibold text-sm tabular-nums">72%</CardAction>
      </CardHeader>
      <CardPanel>
        <Meter aria-label="Shelf space used in Leeds" className="gap-3" value={72}>
          <MeterTrack className="h-2.5 rounded-full">
            <MeterIndicator className="rounded-full" />
          </MeterTrack>
          <div className="flex justify-between text-muted-foreground text-sm">
            <span>864 places used</span>
            <span>336 free</span>
          </div>
        </Meter>
      </CardPanel>
      <CardFooter>
        <CardDescription>Full in about three weeks</CardDescription>
        <Button variant="outline">Free up space</Button>
      </CardFooter>
    </Card>
  );
}
