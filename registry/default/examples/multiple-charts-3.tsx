import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';

// The box is as tall as the chart would be, so nothing jumps when the first ticket comes.
export function MultipleCharts3() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Tickets in Cork</CardTitle>
        <CardDescription>This week</CardDescription>
      </CardHeader>
      <CardPanel>
        <Empty className="h-50 p-0 md:py-0">
          <EmptyHeader>
            <EmptyTitle className="text-base">No tickets this week</EmptyTitle>
            <EmptyDescription>Last week there were 12.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardPanel>
    </Card>
  );
}
