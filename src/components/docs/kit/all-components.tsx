import { Link } from '@tanstack/react-router';
import { createElement, useState } from 'react';
import { slugOf } from '@/components/docs/kit/choices';
import { all, Group, Groups } from '@/components/docs/kit/groups';
import { holdStill } from '@/components/docs/kit/hold-still';
import { lastLook } from '@/components/docs/kit/last-visit';
import { type Piece, pieceGroups, type Row } from '@/components/docs/kit/pieces';
import { Sleeping } from '@/components/docs/kit/sleeping';
import { isExampleReady, useExample } from '@/components/docs/kit/sources';
import { cn } from 'cn';

const Stage = ({ name }: { name: string }) => {
  const example = useExample(name);
  if (!example)
    return <p className="text-sm text-destructive-foreground">Unknown example: {name}</p>;

  return (
    <div
      className="flex text-foreground *:data-[slot=preview]:flex *:data-[slot=preview]:w-full *:data-[slot=preview]:min-w-0"
      onKeyDownCapture={holdStill}
      onPointerDownCapture={holdStill}
    >
      <div data-slot="preview">{createElement(example.component)}</div>
    </div>
  );
};

type PieceProps = Piece & { atOnce: boolean };

const PieceCard = ({ component, example, tip, atOnce }: PieceProps) => {
  const slug = slugOf(component);
  const box = `piece/${example}`;
  const [isShown] = useState(() => atOnce || lastLook(box)?.inView === true);

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-name`}
      className="flex min-w-0 scroll-mt-6 flex-col gap-3"
    >
      <Sleeping name={box} isReady={isShown && isExampleReady(example)}>
        <Stage name={example} />
      </Sleeping>
      <div className="flex flex-wrap items-baseline gap-x-2 text-sm leading-5">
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

const PieceRow = ({ row, atOnce }: { row: Row; atOnce: boolean }) => (
  <div className={cn('grid grid-cols-1 gap-x-4 gap-y-10', twoColumns, threeColumns)}>
    {row.map(({ wide, pieces }, index) => (
      <div
        className={cn(
          'flex min-w-0 flex-col gap-x-4 gap-y-10',
          wide && wholeRow,
          !wide && hasNoNeighbor(row, index) && inPairs
        )}
        key={pieces.at(0)?.component}
      >
        {pieces.map((one) => (
          <PieceCard key={one.component} atOnce={atOnce} {...one} />
        ))}
      </div>
    ))}
  </div>
);

const picks = new Map<'last', string>();

export const AllComponents = () => {
  const [picked, setPicked] = useState(() => picks.get('last') ?? all);
  const pick = (title: string) => {
    picks.set('last', title);
    setPicked(title);
  };

  return (
    <Groups
      label="Show components for"
      onPick={pick}
      picked={picked}
      titles={pieceGroups.map(({ title }) => title)}
    >
      {pieceGroups.map(({ title, about, rows }, index) => (
        <Group about={about} key={title} title={title}>
          <div className="flex flex-col gap-10">
            {rows.map((row) => (
              <PieceRow atOnce={index === 0} key={row.at(0)?.pieces.at(0)?.component} row={row} />
            ))}
          </div>
        </Group>
      ))}
    </Groups>
  );
};
