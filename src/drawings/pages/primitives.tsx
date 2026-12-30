import { areaOf, type Box, box, mix, slants, soft, trip } from '@/drawings/geometry';
import { Clip, Ink, Joint, Label, makePlan, Solid, Tint } from '@/drawings/plan';

const [left, right, spine] = [96, 332, 214];
const trigger: Box = { x: left, y: 35, w: right - left, h: 34, r: 10 };
const root: Box = { x: left + 14, y: 10, w: trigger.w - 28, h: 8, r: 0 };
const top = trigger.y + trigger.h / 2;
const items = ['Dublin', 'Leeds', 'Cork'];
const pitch = 50;
const link = 36;
const names = right + 24;

const [reveals, hides, glides] = [0.9, 6.9, 1.2];
const [closes, opens, folds] = [3.2, 4.8, 1.1];

const popupAt = (open: number): Box => {
  const h = Math.max(items.length * pitch * open, 1);
  return { x: left, y: top + 25 * open, w: trigger.w, h, r: Math.min(12, h / 2) };
};

type OpenProps = { open: number; said: number };

const Look = ({ open, said }: OpenProps) => (
  <>
    <Solid d={box(popupAt(open))} />
    <Tint
      d={box({ x: left + 5, y: top + pitch * open - 20, w: trigger.w - 10, h: 40, r: 8 })}
      opacity={2 * said}
    />
    {items.map((name, index) => (
      <Label
        key={name}
        anchor="start"
        x={left + 18}
        y={top + (index + 1) * pitch * open}
        opacity={said}
      >
        {name}
      </Label>
    ))}
    <Solid d={box(trigger)} />
    <Label anchor="start" x={left + 18} y={top}>
      Site
    </Label>
    <Ink d={`M${right - 24} ${top - 2}l4 4 4 -4`} />
  </>
);

const Root = ({ id }: { id: string }) => (
  <>
    <Clip id={`${id}-root`} d={box(root)} />
    <Ink as="detail" clip={`${id}-root`} d={slants(areaOf(root), 8)} />
    <Ink d={`M${root.x} ${root.y + root.h}h${root.w}M${spine} ${root.y + root.h}V${top}`} />
  </>
);

const Bones = ({ open }: { open: number }) => {
  const step = pitch * open;
  const wide = Math.sqrt(link ** 2 - (step / 2) ** 2);
  const ribs = ['Trigger', ...items].map((name, index) => ({ name, y: top + index * step }));
  const links = ribs.slice(1).map(({ name, y }) => ({ name, y: y - step / 2 }));
  return (
    <>
      <Ink as="hidden" d={box(popupAt(open))} opacity={soft(open, 0.15, 0.4)} />
      <Ink
        d={links
          .map(
            ({ y }) =>
              `M${spine} ${y - step / 2}L${spine + wide} ${y}L${spine} ${y + step / 2}L${spine - wide} ${y}z`
          )
          .join('')}
      />
      <Ink d={ribs.map(({ y }) => `M${root.x} ${y}h${root.w}`).join('')} />
      {links.map(({ name, y }) => (
        <g key={name}>
          <Joint x={spine - wide} y={y} r={3} />
          <Joint x={spine + wide} y={y} r={3} />
        </g>
      ))}
      {ribs.map(({ name, y }) => (
        <g key={name}>
          <Joint x={root.x} y={y} r={4} />
          <Joint x={spine} y={y} r={4} />
          <Joint x={root.x + root.w} y={y} r={4} />
        </g>
      ))}
    </>
  );
};

const PartNames = ({ open, said, bare }: OpenProps & { bare: number }) => (
  <>
    <Label anchor="start" quiet x={names} y={root.y + root.h} opacity={bare}>
      Root
    </Label>
    <Label anchor="start" quiet x={names} y={top}>
      Trigger
    </Label>
    <Label anchor="start" quiet x={names} y={top + pitch * open} opacity={said}>
      Item
    </Label>
    <Label
      anchor="start"
      quiet
      x={names}
      y={top + (items.length * pitch + 17) * open}
      opacity={said}
    >
      Popup
    </Label>
  </>
);

export const { Hero, Compact } = makePlan({
  loop: 8.4,
  still: 2.6,
  compact: { x: 86, y: 0, width: 256, height: 240 },
  draw: (time, id) => {
    const open = 1 - trip(time, closes, opens, folds);
    const said = soft(open, 0.5, 0.8);
    const bare = trip(time, reveals, hides, glides);
    const cut = mix(right + 8, left + 74, bare);

    return (
      <>
        <Clip id={`${id}-look`} d={`M0 0H${cut}V256H0z`} />
        <Clip id={`${id}-bones`} d={`M${cut} 0H480V256H${cut}z`} />
        <g clipPath={`url(#${id}-look)`}>
          <Look open={open} said={said} />
        </g>
        <g clipPath={`url(#${id}-bones)`}>
          <Root id={id} />
          <Bones open={open} />
        </g>
        <Ink as="axis" d={`M${cut} 8V236`} />
        <PartNames bare={bare} open={open} said={said} />
      </>
    );
  },
});
