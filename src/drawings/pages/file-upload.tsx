import { across, makeDrawing, moves, opacity, shown } from '@/drawings/kit';
import { Box, Btn, Label, Quiet } from '@/drawings/ui';

// A file is carried to the area and let go. The sheets open like a fan, gather into one pile, and the
// file is on its way.
const loop = 8;
const near = 1.5;
const letGo = 2.6;
const sent = 5.2;
const end = 7.4;

const turn = (x: number, y: number, degrees: number) =>
  `translate(${x}px,${y}px) rotate(${degrees}deg)`;

const sheetMoves = (side: 1 | -1) =>
  moves(
    loop,
    0.28,
    [near, turn(side * 17, 1, side * 10)],
    [letGo, turn(side * 25, 2, side * 18)],
    [letGo + 0.36, turn(0, 2, 0)],
    [end, turn(side * 17, 1, side * 10)]
  );

const around = '[transform-box:fill-box] [transform-origin:center]';
const edge = 'fill-background stroke-foreground/20';
const mark = 'stroke-foreground/18';

const Sheet = ({ className }: { className: string }) => (
  <rect
    className={className}
    height="38"
    rx="6"
    vectorEffect="non-scaling-stroke"
    width="30"
    x="145"
    y="19"
  />
);

const Arrow = ({ className }: { className: string }) => (
  <path
    className={className}
    d="M160 42.5v-11M154.5 37l5.5-5.5 5.5 5.5"
    strokeLinecap="round"
    strokeWidth="2"
  />
);

const Tile = ({ x, y }: { x: number; y: number }) => (
  <>
    <rect className="fill-danger-500/12" height="32" rx="8" width="32" x={x} y={y} />
    <Label
      anchor="middle"
      className="fill-destructive-foreground font-bold"
      size={10}
      x={x + 16}
      y={y + 16}
    >
      PDF
    </Label>
  </>
);

export const { Hero, Compact } = makeDrawing({
  name: 'file-upload',
  loop,
  width: 320,
  height: 190,
  scale: 1.16,
  tracks: {
    left: sheetMoves(-1),
    right: sheetMoves(1),
    front: moves(
      loop,
      0.28,
      [near, across(0)],
      [letGo, across(0, -6)],
      [letGo + 0.36, `${across(0, 2)} scale(.92)`],
      [end, across(0)]
    ),
    over: shown(loop, near, letGo),
    rest: opacity([0, 1], [near, 1], [near + 0.15, 0], [letGo, 0], [letGo + 0.15, 1], [loop, 1]),
    carried: moves(loop, 1.1, [0.5, across(52, 66)], [letGo + 0.3, across(0)]),
    held: opacity([0, 0], [0.2, 0], [0.5, 1], [letGo, 1], [letGo + 0.2, 0], [loop, 0]),
    row: shown(loop, letGo + 0.3, end),
    sending: shown(loop, letGo + 0.3, sent),
    done: shown(loop, sent + 0.1, end),
    bar: [
      [0, 'transform:scaleX(.06)'],
      [letGo + 0.4, 'transform:scaleX(.06)'],
      [sent - 0.2, 'transform:scaleX(1)'],
      [end, 'transform:scaleX(1)'],
      [loop, 'transform:scaleX(.06)'],
    ],
  },
  part: (
    <>
      <g className="file-upload-rest">
        <rect
          className="fill-background stroke-foreground/30"
          height="129"
          rx="13.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
          width="319"
          x="0.5"
          y="0.5"
        />
      </g>
      <g className="file-upload-over">
        <rect className="fill-background" height="129" rx="13.5" width="319" x="0.5" y="0.5" />
        <rect
          className="fill-primary/6 stroke-primary"
          height="129"
          rx="13.5"
          vectorEffect="non-scaling-stroke"
          width="319"
          x="0.5"
          y="0.5"
        />
      </g>
      <g className={`file-upload-left ${around}`}>
        <Sheet className={edge} />
        <path
          className={mark}
          d="M151 29.5h9M151 35.5h13M151 41.5h10"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </g>
      <g className={`file-upload-right ${around}`}>
        <Sheet className={edge} />
        <path
          className={mark}
          d="m154.5 46.5 5-7 4 5 2-2 4 4"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle className="fill-foreground/18" cx="166" cy="30.5" r="2.5" />
      </g>
      <g className={`file-upload-front ${around}`}>
        <rect
          className={edge}
          height="43"
          rx="7"
          vectorEffect="non-scaling-stroke"
          width="33"
          x="143.5"
          y="15.5"
        />
        <Arrow className="stroke-foreground/80" />
        <g className="file-upload-over">
          <rect className="fill-primary" height="44" rx="7.5" width="34" x="143" y="15" />
          <Arrow className="stroke-primary-foreground" />
        </g>
      </g>
      <g className="file-upload-rest">
        <Label anchor="middle" className="font-semibold" x={160} y={77}>
          Drop files here
        </Label>
      </g>
      <g className="file-upload-over">
        <Label anchor="middle" className="fill-primary font-semibold" x={160} y={77}>
          Let go to add
        </Label>
      </g>
      <Btn h={28} w={104} x={108} y={92}>
        Choose files
      </Btn>
      <g className="file-upload-row">
        <Tile x={0} y={144} />
        <Label size={13} x={44} y={152}>
          Delivery note.pdf
        </Label>
        <g className="file-upload-sending">
          <rect className="fill-foreground/12" height="4" rx="2" width="276" x="44" y="167" />
          <rect
            className="file-upload-bar fill-primary [transform-box:fill-box] [transform-origin:left]"
            height="4"
            rx="2"
            width="276"
            x="44"
            y="167"
          />
        </g>
        <g className="file-upload-done">
          <Quiet size={12} x={44} y={169}>
            840 KB
          </Quiet>
        </g>
      </g>
      <g className="file-upload-held">
        <g className="file-upload-carried">
          <Box h={40} look="popup" r={10} w={40} x={222} y={72} />
          <Tile x={226} y={76} />
          <path
            className="fill-foreground stroke-background"
            d="M250 102l5.5 16 3.2-6.6 7-2.2z"
            strokeWidth="1.5"
          />
        </g>
      </g>
    </>
  ),
});
