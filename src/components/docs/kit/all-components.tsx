import { Link } from '@tanstack/react-router';
import { createElement, use, useRef, useState } from 'react';
import { slugOf } from '@/components/docs/kit/choices';
import { all, Group, Groups } from '@/components/docs/kit/groups';
import { holdStill, sceneClass } from '@/components/docs/kit/hold-still';
import { lastVisit, type Seen, useRememberVisit } from '@/components/docs/kit/last-visit';
import { type Piece, pieceGroups, type Row } from '@/components/docs/kit/pieces';
import { Sleeping } from '@/components/docs/kit/sleeping';
import { loadExampleComponent } from '@/components/docs/kit/sources';
import { cn } from 'cn';

const Stage = ({ name }: { name: string }) => {
  const Component = use(loadExampleComponent(name));
  if (!Component)
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;

  return (
    <div
      className={cn(
        'flex min-h-24 items-center justify-center rounded-2xl border bg-background p-3 text-foreground',
        sceneClass
      )}
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview">{createElement(Component)}</div>
    </div>
  );
};

const usualHeight = 280;

const boxFor = (height = usualHeight) => ({
  className: 'rounded-2xl border',
  style: { minHeight: height },
});

type PieceProps = Piece & { atOnce: boolean; seen?: Seen };

const PieceCard = ({ component, example, tip, atOnce, seen }: PieceProps) => {
  const slug = slugOf(component);
  const isShown = atOnce || seen?.inView === true;

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-name`}
      className="flex min-w-0 scroll-mt-6 flex-col gap-2"
    >
      <div data-piece={example}>
        <Sleeping waiting={isShown ? undefined : boxFor(seen?.height)}>
          <Stage name={example} />
        </Sleeping>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2 ps-1 text-sm leading-5">
        <h3 id={`${slug}-name`} className="font-semibold text-foreground">
          <Link
            className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            params={{ _splat: slug }}
            to="/docs/$"
          >
            {component}
          </Link>
        </h3>
        <p className="text-muted-foreground">{tip}</p>
      </div>
    </article>
  );
};

const twoColumns = '@min-[38rem]:grid-cols-2';
const threeColumns = '@min-[57.5rem]:grid-cols-3';
const wholeRow = '@min-[38rem]:col-span-2';
const inPairs = `${wholeRow} @min-[38rem]:grid @min-[38rem]:grid-cols-2 @min-[57.5rem]:col-span-1 @min-[57.5rem]:flex`;

const hasNoNeighbor = (row: Row, index: number) =>
  row.some(({ wide }) => wide) || index === row.length - 1;

type RowProps = { row: Row; atOnce: boolean; seen: Readonly<Record<string, Seen>> };

const PieceRow = ({ row, atOnce, seen }: RowProps) => (
  <div className={cn('grid grid-cols-1 gap-x-4 gap-y-6', twoColumns, threeColumns)}>
    {row.map(({ wide, pieces }, index) => (
      <div
        className={cn(
          'flex min-w-0 flex-col gap-x-4 gap-y-6',
          wide && wholeRow,
          !wide && hasNoNeighbor(row, index) && inPairs
        )}
        key={pieces.at(0)?.component}
      >
        {pieces.map((one) => (
          <PieceCard key={one.component} atOnce={atOnce} seen={seen[one.example]} {...one} />
        ))}
      </div>
    ))}
  </div>
);

export const AllComponents = () => {
  const page = useRef<HTMLDivElement>(null);
  const [before] = useState(lastVisit);
  const [picked, setPicked] = useState(before.picked ?? all);
  useRememberVisit(page, picked);

  return (
    <div ref={page}>
      <Groups
        label="Show components for"
        onPick={setPicked}
        picked={picked}
        titles={pieceGroups.map(({ title }) => title)}
      >
        {pieceGroups.map(({ title, about, rows }, index) => (
          <Group about={about} key={title} title={title}>
            {rows.map((row) => (
              <PieceRow
                atOnce={index === 0}
                key={row.at(0)?.pieces.at(0)?.component}
                row={row}
                seen={before.pieces}
              />
            ))}
          </Group>
        ))}
      </Groups>
    </div>
  );
};
