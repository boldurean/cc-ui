'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Textarea } from '@/registry/default/ui/textarea';

const letter = (body: string) => `Hello,\n\n${body}\n\nKind regards\nVasilii Boldurean`;

const templates = {
  late: {
    name: 'Late order',
    text: letter(
      'Order PO-48198 was due on Friday, 11 December, and is not here yet. When will it arrive?'
    ),
  },
  wrong: {
    name: 'Wrong part',
    text: letter(
      'Order PO-48198 came on Monday, 14 December, with the wrong part. Can you swap it this week?'
    ),
  },
  thanks: {
    name: 'Thank you',
    text: letter(
      'Order PO-48198 came on Monday, 14 December, and nothing is missing. Thank you for the quick help.'
    ),
  },
};

type Template = keyof typeof templates;

const TemplatePicker = ({
  template,
  onPick,
}: {
  template: Template;
  onPick: (template: Template) => void;
}) => (
  <SegmentedControl
    aria-label="Template"
    className="w-full"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onPick(value as Template)} value={template} />
    }
  >
    {Object.entries(templates).map(([id, { name }]) => (
      <SegmentedControlItem
        className="flex-1 px-1 text-sm"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function Textarea11() {
  const [template, setTemplate] = useState<Template>('late');
  const [text, setText] = useState(templates.late.text);
  const pick = (next: Template) => {
    setTemplate(next);
    setText(templates[next].text);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle id="reply-to-hartmann">Reply to Hartmann</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <TemplatePicker onPick={pick} template={template} />
        <Textarea
          aria-labelledby="reply-to-hartmann"
          onChange={(event) => setText(event.target.value)}
          value={text}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>The dates come from PO-48198</CardDescription>
        <Button disabled={text.trim() === ''}>Send reply</Button>
      </CardFooter>
    </Card>
  );
}
