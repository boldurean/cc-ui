'use client';

import { ChevronDownIcon } from 'lucide-react';
import { type RefObject, useId, useRef, useState } from 'react';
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
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Label } from '@/registry/default/ui/label';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const terms = [
  {
    title: '1. What we look after',
    text: 'The servers, racks and switches in Hall 1 and Hall 2. Parts, work and travel are in the price.',
  },
  {
    title: '2. When we come',
    text: 'The same day when a server is down. The next working day for all the rest.',
  },
  {
    title: '3. What you do',
    text: 'You let us in and keep the room between 18 and 27 °C.',
  },
  {
    title: '4. What costs extra',
    text: 'Damage by water or fire, and devices that are not on the list.',
  },
  {
    title: '5. How you leave',
    text: 'Write to us 30 days before you want to stop. You pay up to your last day.',
  },
];

const FullText = () => (
  <Collapsible defaultOpen>
    <CollapsibleTrigger className="group inline-flex cursor-pointer items-center gap-2 rounded-md font-medium text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
      <span>
        <span className="group-data-panel-open:hidden">Show</span>
        <span className="hidden group-data-panel-open:inline">Hide</span> the full text
      </span>
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
      />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div className="pt-3">
        <ScrollArea className="h-56.5 rounded-lg bg-muted/72" scrollFade>
          <ol className="flex flex-col gap-3 p-3 text-[.8125rem] leading-4.5">
            {terms.map(({ title, text }) => (
              <li className="flex flex-col gap-0.5" key={title}>
                <p className="font-semibold">{title}</p>
                <p className="text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </ScrollArea>
      </div>
    </CollapsiblePanel>
  </Collapsible>
);

type AgreeProps = {
  box: RefObject<HTMLElement | null>;
  messageId: string;
  agreed: boolean;
  missing: boolean;
  renewed: boolean;
  onAgree: (agreed: boolean) => void;
};

const Agree = ({ box, messageId, agreed, missing, renewed, onAgree }: AgreeProps) => (
  <Label className="min-w-0 flex-1 gap-2.5 ps-3 font-normal">
    <Checkbox
      aria-describedby={missing ? messageId : undefined}
      aria-invalid={missing ? true : undefined}
      checked={agreed}
      onCheckedChange={onAgree}
      readOnly={renewed}
      ref={box}
    />
    I agree to the terms
  </Label>
);

export function Collapsible10() {
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState<'open' | 'missing' | 'renewed'>('open');
  const box = useRef<HTMLElement>(null);
  const messageId = useId();

  const agree = (next: boolean) => {
    setAgreed(next);
    setState('open');
  };
  const renew = () => {
    setState(agreed ? 'renewed' : 'missing');
    if (!agreed) box.current?.focus();
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Support contract</CardTitle>
        <CardAction className="text-muted-foreground text-sm">1 year</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        <p className="text-muted-foreground text-sm leading-5">
          We answer within 4 hours, day and night. You can leave with 30 days’ notice.
        </p>
        <FullText />
      </CardPanel>
      <CardFooter className="flex-col items-stretch gap-0">
        <div className="flex items-center gap-3">
          <Agree
            agreed={agreed}
            box={box}
            messageId={messageId}
            missing={state === 'missing'}
            onAgree={agree}
            renewed={state === 'renewed'}
          />
          <Button disabled={state === 'renewed'} focusableWhenDisabled onClick={renew}>
            <span aria-live="polite">{state === 'renewed' ? 'Renewed' : 'Renew'}</span>
          </Button>
        </div>
        {/* The message grows in the same way as the text above, so nothing jumps. */}
        <Collapsible aria-live="polite" open={state === 'missing'}>
          <CollapsiblePanel>
            <CardDescription
              className="pt-0.5 pb-1 text-destructive-foreground text-xs leading-4"
              id={messageId}
            >
              Tick the box to renew
            </CardDescription>
          </CollapsiblePanel>
        </Collapsible>
      </CardFooter>
    </Card>
  );
}
