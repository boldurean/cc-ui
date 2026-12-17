import { makeDrawing, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// An order on its way. The ring moves on by one, and the line behind it fills.
const loop = 8;
const moved = 3;
const end = 7.4;
const row = 46;
const top = 12;
const y = (index: number) => top + index * row;

const steps = [
  ['Ordered', '5 December'],
  ['Packed', 'Yesterday'],
  ['On its way', 'Today'],
  ['Arrives', 'Thursday'],
];

const Done = ({ index }: { index: number }) => (
  <>
    <circle className="fill-primary" cx="10" cy={y(index)} r="4" />
    <path
      className="stroke-primary/40"
      d={`M10 ${y(index) + 14}v18`}
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </>
);

const Current = ({ index }: { index: number }) => (
  <>
    <circle
      className="fill-background stroke-primary"
      cx="10"
      cy={y(index)}
      r="4.5"
      strokeWidth="3"
    />
    <path
      className="stroke-foreground/14"
      d={`M10 ${y(index) + 14}v18`}
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </>
);

const Next = ({ index, last = false }: { index: number; last?: boolean }) => (
  <>
    <circle
      className="fill-background stroke-foreground/28"
      cx="10"
      cy={y(index)}
      r="4.25"
      strokeWidth="1.5"
    />
    {!last && (
      <path
        className="stroke-foreground/14"
        d={`M10 ${y(index) + 14}v18`}
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    )}
  </>
);

type WordsProps = { index: number; look?: 'plain' | 'strong' | 'quiet' };

const Line = ({ index, look = 'plain' }: WordsProps) => {
  const [title, time] = steps[index] ?? [];
  const Title = look === 'quiet' ? Quiet : Label;
  return (
    <>
      <Title className={look === 'strong' ? 'font-semibold' : undefined} x={36} y={y(index)}>
        {title}
      </Title>
      <Quiet anchor="end" size={13} x={300} y={y(index)}>
        {time}
      </Quiet>
    </>
  );
};

export const { Hero, Compact } = makeDrawing({
  name: 'timeline',
  loop,
  width: 300,
  height: top + row * 3 + 12,
  scale: 1.3,
  tracks: {
    before: shown(loop, 0, moved),
    after: shown(loop, moved, end),
  },
  part: (
    <>
      <Done index={0} />
      <Line index={0} />
      <g className="timeline-before">
        <Current index={1} />
        <Line index={1} look="strong" />
        <Next index={2} />
        <Line index={2} look="quiet" />
      </g>
      <g className="timeline-after">
        <Done index={1} />
        <Line index={1} />
        <Current index={2} />
        <Line index={2} look="strong" />
      </g>
      <Next index={3} last />
      <Line index={3} look="quiet" />
    </>
  ),
});
