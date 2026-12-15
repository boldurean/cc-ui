import { across, makeDrawing, opacity, type Stop } from '@/drawings/kit';
import { Label, Lit, Quiet, Rule, Text, Window } from '@/drawings/ui';

// Newest first: an entry comes in on top and the rest move down. These are real entries, in the
// order the page lists them, and dated ones never go out of date.
const loop = 9;
const row = 40;
const entries = [
  { name: 'Badge', change: 'Six new colors', date: '15 December' },
  { name: 'Tabs', change: 'Long rows scroll', date: '15 December' },
  { name: 'Button', change: 'Rebuilt', date: '10 December' },
  { name: 'Calendar', change: 'First release', date: '10 December' },
  { name: 'Card', change: 'First release', date: '10 December' },
  { name: 'Colors', change: 'First version', date: '10 December' },
];
const comes = { tabs: 4.2, badge: 5.8 };

const list: Stop[] = [
  [0, `transform:${across(0)};opacity:1`],
  [3, `transform:${across(0)};opacity:1`],
  [3.2, `transform:${across(0)};opacity:0`],
  [3.21, `transform:${across(0, -2 * row)};opacity:0`],
  [3.4, `transform:${across(0, -2 * row)};opacity:1`],
  [comes.tabs, `transform:${across(0, -2 * row)};opacity:1`],
  [comes.tabs + 0.5, `transform:${across(0, -row)};opacity:1`],
  [comes.badge, `transform:${across(0, -row)};opacity:1`],
  [comes.badge + 0.5, `transform:${across(0)};opacity:1`],
  [loop, `transform:${across(0)};opacity:1`],
];

const fresh = (second: number) =>
  opacity([0, 0], [second, 0], [second + 0.05, 1], [second + 1.1, 1], [second + 1.5, 0], [loop, 0]);

export const { Hero, Compact } = makeDrawing({
  name: 'changelog',
  loop,
  width: 340,
  height: 4 * row,
  scale: 1.32,
  tracks: { list, tabs: fresh(comes.tabs), badge: fresh(comes.badge) },
  part: (
    <Window w={340} h={4 * row}>
      <g className="changelog-list">
        <Lit x={4} y={4} w={332} h={row - 8} className="changelog-badge" />
        <Lit x={4} y={row + 4} w={332} h={row - 8} className="changelog-tabs" />
        {entries.map(({ name, change, date }, index) => (
          <g key={name}>
            <Label x={16} y={row * (index + 0.5)}>
              {name}
            </Label>
            <Text x={96} y={row * (index + 0.5)}>
              {change}
            </Text>
            <Quiet x={324} y={row * (index + 0.5)} size={13} anchor="end">
              {date}
            </Quiet>
            <Rule d={`M0 ${row * (index + 1) + 0.5}h340`} />
          </g>
        ))}
      </g>
    </Window>
  ),
});
