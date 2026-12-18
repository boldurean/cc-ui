import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Btn, Field, Framed, Label, Quiet, Tap, Text } from '@/drawings/ui';

// A press on Continue: the second step gets its tick, the line fills, and the third one begins.
const loop = 7;
const press = 2.6;
const end = 6.4;
const row = 25;

const places = [
  { title: 'Device', x: 26 },
  { title: 'Person', x: 143 },
  { title: 'Check', x: 262 },
];

type StepProps = { index: number };

const Tick = ({ index }: StepProps) => {
  const { title, x } = places.at(index) ?? { title: '', x: 0 };
  return (
    <>
      <circle className="fill-jade-600" cx={x} cy={row} r="12" />
      <path
        className="stroke-white"
        d={`M${x - 4.5} ${row + 0.5}l3 3 6-6.5`}
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <Label x={x + 20} y={row}>
        {title}
      </Label>
    </>
  );
};

const Now = ({ index }: StepProps) => {
  const { title, x } = places.at(index) ?? { title: '', x: 0 };
  return (
    <>
      <circle className="fill-black/10" cx={x} cy={row + 1} r="12.5" />
      <circle
        className="fill-background stroke-foreground/12 dark:fill-[color-mix(in_srgb,var(--background),var(--foreground)_22%)]"
        cx={x}
        cy={row}
        r="11.5"
      />
      <Label anchor="middle" className="font-semibold" size={13} x={x} y={row}>
        {index + 1}
      </Label>
      <Label className="font-semibold" x={x + 20} y={row}>
        {title}
      </Label>
    </>
  );
};

const Later = ({ index }: StepProps) => {
  const { title, x } = places.at(index) ?? { title: '', x: 0 };
  return (
    <>
      <Quiet anchor="middle" className="font-semibold" size={13} x={x} y={row}>
        {index + 1}
      </Quiet>
      <Quiet x={x + 20} y={row}>
        {title}
      </Quiet>
    </>
  );
};

const Line = ({ from, isFull = false }: { from: number; isFull?: boolean }) => (
  <path
    className={isFull ? 'stroke-jade-600' : 'stroke-foreground/14'}
    d={`M${from} ${row}h22`}
    strokeLinecap="round"
    strokeWidth="1.5"
  />
);

const facts = [
  ['Device', 'Laptop, 14 inch'],
  ['Person', 'Anton Klymko'],
];

export const { Hero, Compact } = makeDrawing({
  name: 'stepper',
  loop,
  width: 336,
  height: 176,
  scale: 1.2,
  tracks: {
    before: shown(loop, 0, press),
    after: shown(loop, press, end),
    press: pressed(loop, press),
  },
  part: (
    <>
      <Framed h={176} sheet={0} w={336} x={0} y={0} />
      <rect className="fill-popover" height={84} rx={10} width={328} x={4} y={50} />
      <Tick index={0} />
      <Line from={101} isFull />
      <g className="stepper-before">
        <Now index={1} />
        <Line from={219} />
        <Later index={2} />
        <Field label="Who is it for" w={300} x={18} y={62}>
          <Text x={30} y={102}>
            Anton Klymko
          </Text>
        </Field>
        <Btn h={30} look="main" w={84} x={248} y={140}>
          Continue
        </Btn>
      </g>
      <g className="stepper-after">
        <Tick index={1} />
        <Line from={219} isFull />
        <Now index={2} />
        {facts.map(([label, value], index) => (
          <g key={label}>
            <Quiet x={18} y={78 + index * 28}>
              {label}
            </Quiet>
            <Text anchor="end" x={318} y={78 + index * 28}>
              {value}
            </Text>
          </g>
        ))}
        <Btn h={30} look="main" w={84} x={248} y={140}>
          Order
        </Btn>
      </g>
      <Tap className="stepper-press" x={290} y={157} />
    </>
  ),
});
