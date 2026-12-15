import { BoxIcon, ClipboardListIcon, MapPinIcon, PanelLeftIcon, TruckIcon } from 'lucide-react';
import { across, makeDrawing, moves, opacity, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Label, Rule, Tap, Text, Window } from '@/drawings/ui';

// The frame of an app: the filled row says where people are, and it folds to a rail of icons.
const loop = 9;
const pages = [
  { name: 'Orders', icon: ClipboardListIcon },
  { name: 'Stock', icon: BoxIcon },
  { name: 'Transfers', icon: TruckIcon },
  { name: 'Sites', icon: MapPinIcon },
];
const open = 132;
const rail = 44;

export const { Hero, Compact } = makeDrawing({
  name: 'sidebar',
  loop,
  width: 340,
  height: 168,
  scale: 1.3,
  tracks: {
    row: moves(loop, 0.2, [2, across(0)], [8.4, across(0, 32)]),
    orders: shown(loop, 0, 2),
    stock: shown(loop, 2, 8.4),
    page: moves(loop, 0.5, [4.4, across(0)], [7, across(rail - open)]),
    names: opacity([0, 1], [4.3, 1], [4.6, 0], [7.2, 0], [7.5, 1], [loop, 1]),
    pick: pressed(loop, 2),
    fold: pressed(loop, 4.4),
    unfold: pressed(loop, 7),
  },
  part: (
    <Window w={340} h={168}>
      <rect width="340" height="168" className="fill-sidebar" />
      <g className="sidebar-row">
        <Box x={8} y={10} w={28} h={28} r={8} look="page" />
        <Box x={8} y={10} w={open - 16} h={28} r={8} look="page" className="sidebar-names" />
      </g>
      {pages.map(({ name, icon }, index) => (
        <g key={name}>
          <Icon of={icon} x={22} y={24 + index * 32} className="text-foreground" />
          <Text x={38} y={24 + index * 32} className="sidebar-names">
            {name}
          </Text>
        </g>
      ))}
      <Tap x={80} y={56} className="sidebar-pick" />
      <g className="sidebar-page">
        <rect x={open} y="0" width="320" height="168" className="fill-background" />
        <Rule d={`M${open + 0.5} 0v168M${open} 44.5h320`} />
        <Icon of={PanelLeftIcon} x={open + 22} y={22} />
        <Tap x={open + 22} y={22} className="sidebar-fold" />
        <Tap x={open + 22} y={22} className="sidebar-unfold" />
        {[
          ['orders', 'Orders', 'PO-48213', 'PO-48212', 'PO-48209'],
          ['stock', 'Stock', 'Hinge, 40', 'Bracket, 12', 'Cable set, 8'],
        ].map(([key, title, ...rows]) => (
          <g key={key} className={`sidebar-${key}`}>
            <Label x={open + 42} y={22}>
              {title}
            </Label>
            {rows.map((name, index) => (
              <Text key={name} x={open + 16} y={66 + index * 36}>
                {name}
              </Text>
            ))}
          </g>
        ))}
        <Rule d={`M${open} 84.5h320M${open} 120.5h320`} />
      </g>
    </Window>
  ),
});
