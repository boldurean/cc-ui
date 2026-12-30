import { around, beat, box, mix, part, path, rod, soft } from '@/drawings/geometry';
import { Clip, Dot, Ink, Joint, Label, makePlan, Solid } from '@/drawings/plan';

const ground = 178;
const cart = { w: 60, h: 30, r: 6 };
const plate = { w: 78, h: 26, r: 6 };
const up = 62;
const toast = 118;
const alert = 246;
const gate = { x: 384, y: 108 };
const arm = 62;
const stop = gate.x - 10 - cart.w;
const away = 560;

const slowsDown = (share: number) => (share < 0.75 ? share * 1.143 : 1 - 2.286 * (1 - share) ** 2);

const cartAt = (time: number) =>
  mix(-100, stop, slowsDown(part(time, 0, 4.4))) + (away - stop) * part(time, 6.3, 8.7) ** 2;

const post = (x: number, from: number, to: number) =>
  `M${x - 3} ${from}V${to}M${x + 3} ${from}V${to}`;
const plateAt = (x: number, y = up) => box({ x: x - plate.w / 2, y, ...plate });

const Cart = ({ x }: { x: number }) => {
  const wheels = [x + 14, x + cart.w - 14];
  return (
    <>
      <Solid d={box({ x, y: ground - 10 - cart.h, ...cart })} />
      {wheels.map((wheel, index) => (
        <g key={index === 0 ? 'back' : 'front'}>
          <Joint x={wheel} y={ground - 6} r={5.5} />
          <Dot x={wheel} y={ground - 6} />
        </g>
      ))}
      <Label x={x + cart.w / 2} y={ground - 10 - cart.h / 2}>
        Work
      </Label>
    </>
  );
};

const Toast = ({ id, risen }: { id: string; risen: number }) => {
  const y = mix(ground - 6, up, risen);
  return (
    <>
      <Clip id={`${id}-above`} d={`M0 0H480V${ground}H0z`} />
      <Ink as="hidden" d={plateAt(toast)} opacity={1 - risen} />
      <g clipPath={`url(#${id}-above)`}>
        <Ink d={post(toast, ground, y + plate.h) + plateAt(toast, y)} />
      </g>
    </>
  );
};

const Gate = ({ closed }: { closed: number }) => (
  <>
    <Ink
      as="transfer"
      d={`M${gate.x} ${gate.y + arm}A${arm} ${arm} 0 0 0 ${gate.x + arm} ${gate.y}`}
    />
    <Ink d={post(gate.x, gate.y - 4, up + plate.h) + plateAt(gate.x)} />
    <Ink d={rod(gate, around(gate, arm, (closed * Math.PI) / 2))} />
    <Joint {...gate} r={6} />
  </>
);

const signs = [
  { x: toast, name: 'Toast', says: 'Goes by itself' },
  { x: alert, name: 'Alert', says: 'Stays in its place' },
  { x: gate.x, name: 'Alert dialog', says: 'Stops you' },
];

export const { Hero, Compact, Still } = makePlan({
  loop: 9,
  still: 4.9,
  compact: { x: 4, y: 54, width: 472, height: 132 },
  draw: (time, id) => {
    const x = cartAt(time);
    const near = x + cart.w / 2 - toast;
    const risen = soft(near, -70, -20) * (1 - soft(near, 40, 110));

    return (
      <>
        <Clip id={`${id}-sheet`} d="M0 0H480V256H0z" />
        <Ink
          d={path([
            { x: 8, y: ground },
            { x: 472, y: ground },
          ])}
        />
        <Ink
          as="axis"
          d={signs.map((sign) => `M${sign.x} 36V${ground + 14}`).join('')}
          opacity={0.6}
        />
        <Toast id={id} risen={risen} />
        <Ink d={post(alert, ground, up + plate.h) + plateAt(alert)} />
        <Gate closed={beat(time, 3, 0.7) - beat(time, 5.7, 0.6)} />
        <g clipPath={`url(#${id}-sheet)`}>
          <Cart x={x} />
        </g>
        {signs.map((sign) => (
          <g key={sign.name}>
            <Label x={sign.x} y={24}>
              {sign.name}
            </Label>
            <Label quiet x={sign.x} y={ground + 28}>
              {sign.says}
            </Label>
          </g>
        ))}
      </>
    );
  },
});
