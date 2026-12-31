'use client';

import { type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex min-h-10 items-center border-b py-2">
    <dt className="w-14 shrink-0 text-muted-foreground">{name}</dt>
    <dd className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">{children}</dd>
  </div>
);

const Facts = () => (
  <dl className="border-t text-sm leading-5">
    <Fact name="To">
      <Avatar aria-hidden="true" className="rounded-md [--avatar-size:--spacing(6)]">
        <AvatarFallback className="bg-muted text-[.625rem]">H</AvatarFallback>
      </Avatar>
      Hartmann
    </Fact>
    <Fact name="About">
      <span className="me-auto">Rail kit, 1U · RK-300</span>
      <Badge variant="warning">None in stock</Badge>
    </Fact>
  </dl>
);

export function Textarea18() {
  const [question, setQuestion] = useState(
    'When is the next batch? We need 4 kits in Dublin by Friday. If that is too soon, 2 now and 2 in January would help too.'
  );
  const [sent, setSent] = useState<string | null>(null);
  const isSent = sent === question;

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>New question</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Facts />
        <Field>
          <FieldLabel>Your question</FieldLabel>
          <Textarea
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="e.g. When do you have 4 of them again?"
            value={question}
          />
        </Field>
      </CardPanel>
      <CardFooter className="justify-end @max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          {isSent ? 'Sent to Hartmann' : 'Answers come to your email'}
        </CardDescription>
        <Button variant="outline">Cancel</Button>
        <Button
          disabled={question.trim() === '' || isSent}
          focusableWhenDisabled
          onClick={() => setSent(question)}
        >
          Send
        </Button>
      </CardFooter>
    </Card>
  );
}
