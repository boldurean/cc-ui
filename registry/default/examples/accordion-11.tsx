import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Badge } from '@/registry/default/ui/badge';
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

const rules = [
  {
    id: 'open',
    title: 'Before you open the door',
    text: 'Put on the wrist strap. Read the rack number on the door and on your ticket. If the two are not the same, stop and call the service desk before you touch a cable.',
  },
  {
    id: 'alarm',
    title: 'When the alarm sounds',
    text: 'Leave everything as it is, close the door behind you and walk to the gate. Do not go back in for your tools.',
  },
  {
    id: 'leave',
    title: 'Before you leave',
    text: 'Look at the lights, all of them should be green. Count your tools, lock the door and write down what you changed.',
  },
];

export function Accordion11() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack B4, Hall 1</CardTitle>
        <CardDescription>28 of 42 units used</CardDescription>
        <CardAction>
          <Badge size="lg" variant="success">
            Running
          </Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pb-1">
        <Accordion className="border-t" defaultValue={['open']}>
          {rules.map(({ id, title, text }) => (
            <AccordionItem key={id} value={id}>
              <AccordionTrigger className="*:data-[slot=accordion-indicator]:-rotate-90 py-3.5 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
                {title}
              </AccordionTrigger>
              <AccordionPanel className="pe-8">{text}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </CardPanel>
      <CardFooter>
        <CardDescription>Checked today at 7:10</CardDescription>
        <Button variant="outline">Report a fault</Button>
      </CardFooter>
    </Card>
  );
}
