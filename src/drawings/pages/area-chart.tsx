import { beat, ease, mix, part, path, soft } from '@/drawings/geometry';
import { Ink, Label, makePlan, Tint, Words } from '@/drawings/plan';

const [left, right, floor] = [16, 384, 226];
const unit = 1.2;
const samples = Array.from({ length: 47 }, (_, index) => index / 46);
const months = Array.from({ length: 12 }, (_, index) => index / 11);

const falls = { takes: 0.7, spread: 0.9 };
const adds = 4;
const lifts = 6.3;

type Site = {
  name: string;
  laptops: (share: number) => number;
  hangs: number;
  lands: number;
  tint: number;
};

const sites: Site[] = [
  {
    name: 'Dublin',
    laptops: (share) => 60 - 22 * (1 - share) + 9 * Math.sin(6 * (1 - share)),
    hangs: floor,
    lands: 0,
    tint: 3,
  },
  {
    name: 'Leeds',
    laptops: (share) => 42 - 12 * (1 - share) - 9 * Math.sin(7 * (1 - share)),
    hangs: 134,
    lands: 0.7,
    tint: 2,
  },
  {
    name: 'Cork',
    laptops: (share) => 30 - 8 * (1 - share) + 7 * Math.sin(8 * (1 - share)),
    hangs: 69,
    lands: 2.3,
    tint: 1,
  },
];

const heightOf = (some: readonly Site[], share: number) =>
  unit * some.reduce((sum, { laptops }) => sum + laptops(share), 0);

const layers = sites.map((site, index) => ({
  ...site,
  below: sites.slice(0, index),
  lifts: lifts - index * 0.2,
}));
type Layer = (typeof layers)[number];

const Band = ({ layer, time }: { layer: Layer; time: number }) => {
  const foot = (share: number) => {
    const starts = layer.lands + share * falls.spread;
    const down = ease(part(time, starts, starts + falls.takes)) - beat(time, layer.lifts, 1.3);
    return {
      x: mix(left, right, share),
      y: mix(layer.hangs, floor - heightOf(layer.below, share), down),
    };
  };
  const head = (share: number) => {
    const { x, y } = foot(share);
    return { x, y: y - heightOf([layer], share) };
  };
  const outline = `${path([...samples.map(head), ...samples.toReversed().map(foot)])}z`;

  return (
    <>
      <Tint d={outline} opacity={layer.tint} />
      <Ink as="guide" d={months.map((month) => path([foot(month), head(month)])).join('')} />
      <Ink d={outline} />
      <Label anchor="start" x={right + 10} y={(foot(1).y + head(1).y) / 2}>
        {`${layer.name} ${Math.round(layer.laptops(1))}`}
      </Label>
    </>
  );
};

const Total = ({ opacity }: { opacity: number }) => {
  const [height, at] = [heightOf(sites, 1), right + 74];
  const top = floor - height;
  return (
    <g opacity={opacity}>
      <Ink as="guide" d={`M${right} ${top}H${at + 6}M${right} ${floor}H${at + 6}`} />
      <Ink
        as="detail"
        d={`M${at} ${top}V${floor}M${at - 4} ${top + 4}l8 -8M${at - 4} ${floor + 4}l8 -8`}
      />
      <Label anchor="end" x={at + 8} y={top - 14}>
        {`${Math.round(height / unit)} laptops`}
      </Label>
    </g>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 3.05,
  compact: { x: 8, y: 17, width: 384, height: 218 },
  draw: (time) => (
    <>
      {layers.map((layer) => (
        <Band key={layer.name} layer={layer} time={time} />
      ))}
      <Words>
        <Total opacity={soft(time, adds, adds + 0.3) * (1 - soft(time, 5.7, 6))} />
      </Words>
    </>
  ),
});
