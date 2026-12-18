'use client';

import { CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { Textarea } from '@/registry/default/ui/textarea';

const firstText = `name: srv-dub-a4-02
address: 10.4.12.300
port: 22
backup daily`;

type Check = { test: RegExp; text: string };

const checks: Partial<Record<string, Check>> = {
  address: {
    test: /^((25[0-5]|2[0-4]\d|1?\d?\d)(\.(?!$)|$)){4}$/,
    text: 'An address has four numbers from 0 to 255.',
  },
  port: { test: /^\d{1,5}$/, text: 'A port is a number, such as 22.' },
};

const problemIn = (line: string) => {
  if (line.trim() === '') return undefined;
  const [key = '', ...rest] = line.split(':');
  if (rest.length === 0) return 'Put a colon after the name.';
  const check = checks[key.trim()];
  return check === undefined || check.test.test(rest.join(':').trim()) ? undefined : check.text;
};

const problemsIn = (text: string) =>
  text
    .split('\n')
    .map((line, index) => ({ number: index + 1, text: problemIn(line) }))
    .filter((problem) => problem.text !== undefined);

const placeOf = (text: string, number: number) => {
  const lines = text.split('\n');
  const start = lines.slice(0, number - 1).join('\n').length + (number === 1 ? 0 : 1);
  return { end: start + (lines.at(number - 1)?.length ?? 0), start };
};

export function Resizable9() {
  const field = useRef<HTMLTextAreaElement>(null);
  const panel = useResizablePanel({ defaultSize: 128, maxSize: 200, minSize: 72 });
  const [text, setText] = useState(firstText);
  const problems = problemsIn(text);

  const goTo = (number: number) => {
    const { start, end } = placeOf(text, number);
    field.current?.focus();
    field.current?.setSelectionRange(start, end);
  };

  return (
    <ResizablePanelGroup className="h-84" orientation="vertical">
      <ResizablePanel minSize={120}>
        <Textarea
          aria-label="Settings of server 2"
          className="min-h-0 flex-1 *:h-full *:resize-none *:px-5 *:py-4 *:font-mono *:text-base *:leading-6 sm:*:text-[0.8125rem]"
          onChange={({ target }) => setText(target.value)}
          ref={field}
          spellCheck={false}
          unstyled
          value={text}
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Height of the problems" panel={panel} />
      <ResizablePanel className="overflow-y-auto p-1.5" panel={panel}>
        {problems.length === 0 && (
          <p className="flex items-center gap-2 px-3.5 py-2 text-sm">
            <CircleCheckIcon className="size-4 text-success-foreground" />
            No problems
          </p>
        )}
        {problems.map((problem) => (
          <button
            className="flex items-start gap-2 rounded-lg px-3.5 py-2 text-start text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            key={problem.number}
            onClick={() => goTo(problem.number)}
            type="button"
          >
            <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-destructive-foreground" />
            Line {problem.number}: {problem.text}
          </button>
        ))}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
