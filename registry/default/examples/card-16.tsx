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

const Hinge = () => (
  <svg
    aria-hidden="true"
    className="h-19 w-26 fill-background stroke-[1.5] stroke-muted-foreground"
    strokeLinejoin="round"
    viewBox="0 0 104 76"
  >
    <path d="M4 8h40v60H4zM60 8h40v60H60zM46 4h12v18H46zM46 29h12v18H46zM46 54h12v18H46z" />
    <path d="M16 20a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16 38a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16 56a3 3 0 1 0 6 0a3 3 0 1 0-6 0M82 20a3 3 0 1 0 6 0a3 3 0 1 0-6 0M82 38a3 3 0 1 0 6 0a3 3 0 1 0-6 0M82 56a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />
  </svg>
);

export function Card16() {
  return (
    <Card className="w-full max-w-82">
      <div className="mx-3 mt-3 grid h-28 place-items-center rounded-lg bg-muted">
        <Hinge />
      </div>
      <CardHeader className="pt-3.5">
        <CardTitle className="text-sm">Hinge, steel</CardTitle>
        <CardDescription className="text-xs">HN-204 · 340 in stock</CardDescription>
        <CardAction className="font-semibold text-sm tabular-nums">€4.00</CardAction>
      </CardHeader>
      <CardFooter>
        <NumberField aria-label="How many" className="w-28" defaultValue={20} min={1}>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput className="px-0" />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
        <Button className="flex-1">Add to order</Button>
      </CardFooter>
    </Card>
  );
}
