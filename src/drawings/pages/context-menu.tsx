import { CheckIcon, FileTextIcon } from 'lucide-react';
import { makeDrawing, pressed, shown } from '@/drawings/kit';
import { Box, Icon, Lit, Quiet, Rule, Tap, Text } from '@/drawings/ui';

// The actions for the thing people right-clicked: they open at the pointer and act on that row.
const loop = 7;
const rows = ['Quote 4480', 'Quote 4481', 'Quote 4482'];
const menu = { x: 130, y: 56 };

export const { Hero, Compact } = makeDrawing({
  name: 'context-menu',
  loop,
  width: 330,
  height: 158,
  scale: 1.3,
  tracks: {
    open: shown(loop, 0, 2.7),
    done: shown(loop, 2.7, 6.4),
    tap: pressed(loop, 2.5),
  },
  part: (
    <>
      <Box x={0} y={0} w={330} h={120} look="page" r={12} />
      <rect x="1" y="40" width="328" height="40" className="context-menu-open fill-accent" />
      <Rule d="M0 40.5h330M0 80.5h330" />
      {rows.map((row, index) => (
        <g key={row}>
          <Icon of={FileTextIcon} x={22} y={20 + index * 40} />
          <Text x={40} y={20 + index * 40}>
            {row}
          </Text>
        </g>
      ))}
      <g className="context-menu-done">
        <Icon of={CheckIcon} x={302} y={60} className="text-success-foreground" />
        <Quiet x={288} y={60} anchor="end">
          Done
        </Quiet>
      </g>
      <g className="context-menu-open">
        <Box x={menu.x} y={menu.y} w={180} h={101} look="popup" />
        <Lit x={menu.x + 4} y={menu.y + 32} w={172} />
        <Text x={menu.x + 14} y={menu.y + 18}>
          Edit
        </Text>
        <Quiet x={menu.x + 166} y={menu.y + 18} size={12} anchor="end">
          ⌘E
        </Quiet>
        <Text x={menu.x + 14} y={menu.y + 46}>
          Mark as done
        </Text>
        <Rule d={`M${menu.x + 8} ${menu.y + 64.5}h164`} />
        <Text x={menu.x + 14} y={menu.y + 83} className="fill-destructive-foreground">
          Delete
        </Text>
        <Tap x={menu.x + 120} y={menu.y + 46} className="context-menu-tap" />
      </g>
    </>
  ),
});
