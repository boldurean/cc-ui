import { makeDrawing, Note, pressed, shown, type Stop } from '@/drawings/kit';
import { Check, Tap, Text } from '@/drawings/ui';

// The parent adds up its children: a dash for some, a tick for all, empty for none.
const loop = 8.4;
const turn = loop / 3;
const places = ['Birmingham', 'Leeds', 'Manchester'];

// The first place is on in the mix and in all, the rest only in all.
const firstOn: Stop[] = [
  [0, 'opacity:1'],
  [turn * 2, 'opacity:1'],
  [turn * 2 + 0.15, 'opacity:0'],
  [loop - 0.15, 'opacity:0'],
  [loop, 'opacity:1'],
];

export const { Hero, Compact } = makeDrawing({
  name: 'checkbox-group',
  loop,
  width: 180,
  height: 116,
  scale: 1.6,
  tracks: {
    some: shown(loop, 0, turn),
    all: shown(loop, turn, turn * 2),
    none: shown(loop, turn * 2, loop - 0.15),
    first: firstOn,
    tap: pressed(loop, turn, turn * 2, loop - 0.31),
  },
  part: (
    <>
      <Check x={0} y={2} />
      <Check x={0} y={2} state="mixed" className="checkbox-group-some" />
      <Check x={0} y={2} state="on" className="checkbox-group-all" />
      <Text x={24} y={10} className="font-medium">
        All sites
      </Text>
      {places.map((place, index) => (
        <g key={place}>
          <Check x={24} y={34 + index * 32} />
          <Check
            x={24}
            y={34 + index * 32}
            state="on"
            className={index === 0 ? 'checkbox-group-first' : 'checkbox-group-all'}
          />
          <Text x={48} y={42 + index * 32}>
            {place}
          </Text>
        </g>
      ))}
      <Tap x={8} y={10} className="checkbox-group-tap" />
    </>
  ),
  notes: ({ x, y }) => (
    <>
      {[
        ['some', 'Some are on'],
        ['all', 'All are on'],
        ['none', 'None is on'],
      ].map(([key, words]) => (
        <Note key={key} x={x(96)} y={y(10)} className={`checkbox-group-${key}`}>
          {words}
        </Note>
      ))}
    </>
  ),
});
