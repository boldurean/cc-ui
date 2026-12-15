import { CheckIcon } from 'lucide-react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';

const steps = [
  { name: 'Stop new changes', note: '2 seconds', state: 'done' },
  { name: 'Copy 42 servers', note: '31 minutes', state: 'done' },
  { name: 'Check every copy', note: '18 of 42', state: 'now' },
  { name: 'Send the report', note: 'Next', state: 'later' },
] as const;

const marks = {
  done: <CheckIcon aria-label="Done" className="size-4 text-success" />,
  now: <Loader label="Running" size="compact" />,
  later: <span aria-hidden="true" className="size-3.5 rounded-full border-2" />,
};

export function Loader10() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Night backup</FrameTitle>
        <p className="text-muted-foreground text-sm">Step 3 of 4</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ol className="text-sm">
          {steps.map(({ name, note, state }) => (
            <li className="flex items-center gap-3 border-t px-4 py-3 first:border-t-0" key={name}>
              <span className="grid w-4 shrink-0 place-items-center">{marks[state]}</span>
              <span
                className={`flex-1 ${state === 'now' ? 'font-medium' : ''} ${state === 'later' ? 'text-muted-foreground' : ''}`}
              >
                {name}
              </span>
              <span className="text-muted-foreground tabular-nums">{note}</span>
            </li>
          ))}
        </ol>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p className="text-muted-foreground text-sm">You can close this page</p>
      </FrameFooter>
    </Frame>
  );
}
