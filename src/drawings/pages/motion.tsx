import { around, beat, part, rod, soft, type Spot } from '@/drawings/geometry';
import { Plate } from '@/drawings/parts';
import { Clip, Dot, Ink, Joint, Label, makePlan } from '@/drawings/plan';

const floor = 222;
const reach = 184;
const hub: Spot = { x: 212, y: floor };
const toast = { after: 14, w: 92, h: 34, r: 9 };

const [starts, takes] = [0.7, 2];
const returns = 4.4;

const softly = (share: number) => Math.sin((share * Math.PI) / 2);
const evenly = (share: number) => share;
const heightOf = (rises: typeof softly, share: number) => floor - reach * rises(share);

const near = { name: 'Lands softly', scale: 236, rises: softly };
const far = { name: 'Even speed', scale: 356, rises: evenly };

const tipAt = (share: number, longer = 0) =>
  around(hub, reach + longer, Math.PI + (share * Math.PI) / 2);

const dial = `M${hub.x - reach} ${floor}A${reach} ${reach} 0 0 1 ${hub.x} ${floor - reach}`;
const marks = Array.from({ length: 9 }, (_, index) => index / 8).map((share) => {
  const [on, off] = [tipAt(share), tipAt(share, 7)];
  return {
    share,
    tick: `M${on.x} ${on.y}L${off.x} ${off.y}`,
    guide: `M${on.x} ${on.y}H${near.scale}`,
    stops: [near, far].map(({ scale, rises }) => `M${scale} ${heightOf(rises, share)}h8`).join(''),
  };
});

const Marks = ({ share, opacity }: { share: number; opacity: number }) =>
  marks.map((mark) => (
    <g key={mark.share} opacity={opacity * soft(share, mark.share - 0.02, mark.share + 0.03)}>
      <Ink as="guide" d={mark.guide} opacity={1.6} />
      <Ink as="detail" d={mark.stops} />
    </g>
  ));

type WayProps = typeof near & { share: number; above: string };

const Way = ({ name, scale, rises, share, above }: WayProps) => {
  const { after, ...size } = toast;
  return (
    <>
      <Ink as="detail" d={`M${scale} ${floor}V${floor - reach - 8}`} />
      <g clipPath={`url(#${above})`}>
        <Plate
          at={{ x: scale + after, y: heightOf(rises, share), ...size }}
          name="Order sent"
          tint={2}
        />
      </g>
      <Label quiet x={scale + after + size.w / 2} y={floor + 18}>
        {name}
      </Label>
    </>
  );
};

export const { Hero, Compact } = makePlan({
  loop: 6.4,
  still: 1.9,
  compact: { x: 14, y: 24, width: 452, height: 208 },
  draw: (time, id) => {
    const share = part(time, starts, starts + takes) - beat(time, returns, 0.9);
    const tip = tipAt(share);
    const above = `${id}-above`;

    return (
      <>
        <Clip d={`M0 0H480V${floor - 1}H0z`} id={above} />
        <Ink as="detail" d={`M16 ${floor}H464${dial}${marks.map(({ tick }) => tick).join('')}`} />
        <Marks opacity={1 - soft(time, returns, returns + 0.4)} share={share} />
        <Way {...near} above={above} share={share} />
        <Way {...far} above={above} share={share} />
        <Ink as="detail" d={`M${tip.x} ${tip.y}H${near.scale + toast.after}`} />
        <Ink d={rod(hub, tip)} />
        <Joint {...hub} r={5} />
        <Joint {...tip} r={5} />
        <Dot {...tip} />
        <Label quiet anchor="start" x={20} y={40}>
          Equal steps in time
        </Label>
      </>
    );
  },
});
