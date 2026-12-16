'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const requests = [
  {
    id: 'docks',
    title: '12 docks for floor 2',
    note: 'Michael Lever · Two failed last night',
    amount: '€1,140',
    due: 'Needed today',
    late: true,
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    id: 'day-off',
    title: 'A day off, 24 December',
    note: 'Tim Collins · Fergal drives instead',
    amount: '1 day',
    due: 'In 9 days',
    late: false,
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    id: 'write-off',
    title: 'Write off 3 docks',
    note: 'Fergal Coffey · Broken in the truck',
    amount: '€285',
    due: 'This week',
    late: false,
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

type Request = (typeof requests)[number];
type Answer = 'Approved' | 'Declined';
type RowProps = { request: Request; answer?: Answer; onAnswer: (answer: Answer) => void };

const RequestRow = ({ request, answer, onAnswer }: RowProps) => (
  <TableRow>
    <TableCell className="whitespace-normal">
      <div className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="@max-md:hidden">
          <AvatarFallback className={request.color}>{request.initials}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium leading-5">{request.title}</p>
          <p className="@max-sm:hidden text-muted-foreground text-xs leading-4">{request.note}</p>
          <p className="@sm:hidden text-muted-foreground text-xs leading-4">
            {request.amount}, {request.due.toLowerCase()}
          </p>
        </div>
      </div>
    </TableCell>
    <TableCell className="@max-sm:hidden text-right">
      <p className="font-medium leading-5">{request.amount}</p>
      <p
        className={`text-xs leading-4 ${request.late ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
      >
        {request.due}
      </p>
    </TableCell>
    <TableCell className="w-px text-right">
      {answer ? (
        <Badge variant={answer === 'Approved' ? 'success' : 'secondary'}>{answer}</Badge>
      ) : (
        <div className="flex gap-1.5">
          <Button onClick={() => onAnswer('Declined')} size="sm" variant="outline">
            No
          </Button>
          <Button onClick={() => onAnswer('Approved')} size="sm">
            Approve
          </Button>
        </div>
      )}
    </TableCell>
  </TableRow>
);

export function Table11() {
  const [view, setView] = useState('open');
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});
  const open = requests.filter(({ id }) => answers[id] === undefined);
  const answered = requests.filter(({ id }) => answers[id] !== undefined);
  const shown = view === 'open' ? open : answered;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 ps-4 pe-2 py-0">
        <FrameTitle>Requests</FrameTitle>
        <Badge aria-label={`${open.length} open`} className="@max-2xs:hidden" variant="secondary">
          {open.length}
        </Badge>
        <SegmentedControl
          aria-label="Requests"
          className="ms-auto"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setView(String(value))} value={view} />
          }
          size="sm"
        >
          <SegmentedControlItem render={<RadioPrimitive.Root value="open" />}>
            Open
          </SegmentedControlItem>
          <SegmentedControlItem render={<RadioPrimitive.Root value="answered" />}>
            Answered
          </SegmentedControlItem>
        </SegmentedControl>
      </FrameHeader>
      <FramePanel className="min-h-43 overflow-hidden p-0">
        <Table aria-label="Requests">
          <TableHeader className="sr-only">
            <TableRow>
              <TableHead>Request</TableHead>
              <TableHead className="@max-sm:hidden">Amount</TableHead>
              <TableHead>Answer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((request) => (
              <RequestRow
                answer={answers[request.id]}
                key={request.id}
                onAnswer={(answer) => setAnswers({ ...answers, [request.id]: answer })}
                request={request}
              />
            ))}
            {shown.length === 0 && (
              <TableRow>
                <TableCell className="h-24 text-center text-muted-foreground" colSpan={3}>
                  {view === 'open' ? 'Nothing waits for you' : 'No answers yet'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
