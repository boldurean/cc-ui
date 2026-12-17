import { steps } from '@/components/docs/check/example';

// For people who have no code at hand. A press puts one into the field, where it is theirs to change.
const laptop = `<Card>
  <CardHeader>
    <CardTitle>Add a laptop</CardTitle>
  </CardHeader>
  <CardContent>
    <Input placeholder="Serial number" />
    <Input placeholder="Who gets it" />
  </CardContent>
  <CardFooter>
    <Button variant="outline">Cancel</Button>
    <Button>Submit</Button>
  </CardFooter>
</Card>`;

const tooltip = `<Frame>
  <Button>Save draft</Button>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button disabled>Send order</Button>
    </TooltipTrigger>
    <TooltipContent>Add a laptop first</TooltipContent>
  </Tooltip>
  <Button size="icon" variant="ghost">
    <Printer />
  </Button>
</Frame>`;

export type Sample = { name: string; about: string; code: string };

export const samples: readonly Sample[] = [
  { name: 'Delete an order', about: 'A dialog with six faults', code: steps[0]?.before ?? '' },
  { name: 'Add a laptop', about: 'A form in a card', code: laptop },
  { name: 'Send an order', about: 'Buttons and a tooltip', code: tooltip },
];
