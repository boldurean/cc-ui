import { ChevronLeftIcon, ChevronRightIcon, MinusIcon, PlusIcon, XIcon } from 'lucide-react';
import { makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Box, Framed, Icon, Label, Quiet, Tap } from '@/drawings/ui';

const loop = 7.4;
const closer = 2.2;
const away = 5.6;

const top = 40;
const bottom = 126;
const disks = Array.from({ length: 12 }, (_, index) => ({
  isOut: index === 6,
  x: 16 + (index % 4) * 68,
  y: top + 6 + Math.floor(index / 4) * 26,
}));

const Disk = ({ isOut, x, y }: { isOut: boolean; x: number; y: number }) => (
  <>
    <rect
      className={isOut ? 'fill-gray-400' : 'fill-gray-600'}
      height={isOut ? 26 : 22}
      rx={2}
      width={isOut ? 68 : 62}
      x={isOut ? x - 3 : x}
      y={isOut ? y - 3 : y}
    />
    <path
      className="stroke-gray-800"
      d={`M${x + 6} ${y + 6}h32M${x + 6} ${y + 11}h32M${x + 6} ${y + 16}h32`}
      strokeWidth={2}
    />
    <circle
      className={isOut ? 'fill-warning' : 'fill-success'}
      cx={x + 52}
      cy={y + 15}
      r={isOut ? 3.5 : 1.8}
    />
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'image-viewer',
  loop,
  width: 304,
  height: 168,
  scale: 1.3,
  tracks: {
    near: shown(loop, closer, away),
    picture: moves(
      loop,
      0.5,
      [closer, 'translate(0px,0px) scale(1)'],
      [away, 'translate(-292px,-126px) scale(2.5)']
    ),
    press: pressed(loop, closer),
    whole: shown(loop, 0, closer),
  },
  part: (id) => (
    <>
      <defs>
        <clipPath id={`${id}-stage`}>
          <path d={`M4 ${top}H300V${bottom - 10}a10 10 0 0 1 -10 10H14a10 10 0 0 1 -10 -10Z`} />
        </clipPath>
      </defs>
      <Framed h={168} sheet={bottom - 4} w={304} x={0} y={0} />
      <Label className="font-semibold" x={16} y={22}>
        Disk 7.jpg
      </Label>
      <Icon of={XIcon} x={284} y={22} />
      <g clipPath={`url(#${id}-stage)`}>
        <g className="image-viewer-picture">
          <rect className="fill-gray-800" height={bottom - top} width={296} x={4} y={top} />
          {disks.map((disk) => (
            <Disk key={`${disk.x} ${disk.y}`} {...disk} />
          ))}
        </g>
      </g>
      <Box h={28} look="field" w={28} x={8} y={133} />
      <Icon of={ChevronLeftIcon} x={22} y={147} />
      <Box h={28} look="field" w={28} x={42} y={133} />
      <Icon of={ChevronRightIcon} x={56} y={147} />
      <Quiet x={80} y={147}>
        2 of 4
      </Quiet>
      <Icon className="image-viewer-near" of={MinusIcon} x={200} y={147} />
      <Quiet anchor="middle" className="image-viewer-near" x={236} y={147}>
        250%
      </Quiet>
      <Icon className="image-viewer-whole opacity-40" of={MinusIcon} x={248} y={147} />
      <Icon of={PlusIcon} x={280} y={147} />
      <Tap className="image-viewer-press" x={281} y={149} />
    </>
  ),
});
