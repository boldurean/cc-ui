import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const Server = () => (
  <svg
    aria-hidden="true"
    className="w-full max-w-60 fill-background stroke-[1.5] stroke-muted-foreground"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 240 48"
  >
    <path d="M1.75 8h12.5v32H1.75zM225.75 8h12.5v32h-12.5z" />
    <path className="fill-muted" d="M14.25 4h211.5v40H14.25z" />
    <path d="M22 11h20v26H22zM46 11h20v26H46zM70 11h20v26H70zM94 11h20v26H94zM118 11h20v26h-20zM142 11h20v26h-20z" />
    <path d="M27 31h10M51 31h10M75 31h10M99 31h10M123 31h10M147 31h10M172 14h28M172 20h28M172 26h28M172 32h28M8 14v4M8 30v4M232 14v4M232 30v4" />
    <circle cx="213" cy="18" r="4" />
    <circle className="fill-success stroke-none" cx="213" cy="32" r="2.5" />
  </svg>
);

export function Card16() {
  return (
    <Card className="w-full max-w-82">
      <div className="mx-3 mt-3 grid h-28 place-items-center rounded-lg bg-muted px-6">
        <Server />
      </div>
      <CardHeader className="pt-3.5">
        <CardTitle className="text-sm">Rack server, 1U</CardTitle>
        <CardDescription className="text-xs">SR-110 · 8 in stock</CardDescription>
        <CardAction className="font-semibold text-sm tabular-nums">€3,420</CardAction>
      </CardHeader>
      <CardFooter>
        <NumberField className="w-28" defaultValue={2} max={8} min={1}>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="One server less" />
            <NumberFieldInput aria-label="How many" className="px-0" />
            <NumberFieldIncrement aria-label="One server more" />
          </NumberFieldGroup>
        </NumberField>
        <Button className="flex-1">Add to order</Button>
      </CardFooter>
    </Card>
  );
}
