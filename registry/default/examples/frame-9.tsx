import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const parts = [
  { name: 'Patch cable, 3 m', pieces: 40 },
  { name: 'Power cable set', pieces: 12 },
  { name: 'SSD, 960 GB', pieces: 4 },
];

const allPieces = parts.reduce((sum, { pieces }) => sum + pieces, 0);

const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-10 items-center justify-between gap-4 border-t px-4 py-2 text-sm leading-5 first:border-t-0">
    {children}
  </div>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <Row>
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="flex items-center gap-2 text-end">{children}</dd>
  </Row>
);

export function Frame9() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Move to Cork</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">16 December, 9:00</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <dl>
          <Fact name="From">Dublin, shelf B4</Fact>
          <Fact name="To">Cork, shelf B2</Fact>
          <Fact name="Field engineer">
            <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
              <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
                TC
              </AvatarFallback>
            </Avatar>
            Tim Collins
          </Fact>
        </dl>
      </FramePanel>
      <FramePanel className="p-0">
        <dl className="tabular-nums">
          {parts.map(({ name, pieces }) => (
            <Row key={name}>
              <dt>{name}</dt>
              <dd>{pieces}</dd>
            </Row>
          ))}
          <Row>
            <dt className="font-semibold">All pieces</dt>
            <dd className="font-semibold">{allPieces}</dd>
          </Row>
        </dl>
      </FramePanel>
    </Frame>
  );
}
