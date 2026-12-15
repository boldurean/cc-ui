import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

// Keys with a word between them are pressed one after the other, the rest together.
const shortcuts = [
  { name: 'Find anything', keys: ['⌘', 'K'] },
  { name: 'New ticket', keys: ['N'] },
  { name: 'Go to racks', keys: ['G', 'R'], between: 'then' },
  { name: 'Take the next ticket', keys: ['T'] },
  { name: 'Close without saving', keys: ['Esc'] },
];

const Keys = ({ keys, between }: { keys: string[]; between?: string }) => (
  <KbdGroup>
    {keys.map((key) => (
      <span className="group/key inline-flex items-center gap-1" key={key}>
        {between !== undefined && (
          <span className="px-0.5 font-sans text-muted-foreground text-xs group-first/key:hidden">
            {between}
          </span>
        )}
        <Kbd className="border bg-background">{key}</Kbd>
      </span>
    ))}
  </KbdGroup>
);

export function Kbd3() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Shortcuts</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl>
          {shortcuts.map(({ name, keys, between }) => (
            <div
              className="flex min-h-10 items-center justify-between gap-4 border-t px-4 py-2 text-sm leading-5 first:border-t-0"
              key={name}
            >
              <dt>{name}</dt>
              <dd className="shrink-0">
                <Keys between={between} keys={keys} />
              </dd>
            </div>
          ))}
        </dl>
      </FramePanel>
      <FrameFooter className="px-4 py-2">
        <p className="text-muted-foreground text-xs leading-5">
          Press <Kbd className="mx-1 border bg-background">?</Kbd> any time to open this list
        </p>
      </FrameFooter>
    </Frame>
  );
}
