import { LinkIcon, MailIcon } from 'lucide-react';
import { across, makeDrawing, moves, opacity } from '@/drawings/kit';
import { Backdrop, Btn, Icon, Label, Rule, Tap, Text, Window } from '@/drawings/ui';

// A panel from the edge of the screen, and a swipe sends it back.
const loop = 6.6;

export const { Hero, Compact } = makeDrawing({
  name: 'drawer',
  loop,
  width: 220,
  height: 172,
  scale: 1.28,
  tracks: {
    panel: moves(loop, 0.5, [2.6, across(0)], [5.4, across(0, 136)]),
    dim: opacity([0, 1], [2.6, 1], [3.1, 0], [5.4, 0], [5.9, 1], [loop, 1]),
    finger: moves(loop, 0.5, [2.6, across(0)], [5.4, across(0, 70)]),
    touch: opacity([0, 0], [2.1, 0], [2.3, 1], [2.9, 1], [3.1, 0], [loop, 0]),
  },
  part: (
    <Window w={220} h={172}>
      <Label x={16} y={24} size={16} className="font-semibold">
        Order 4821
      </Label>
      <Rule d="M0 44.5h220M0 84.5h220M0 124.5h220" />
      {['Hinge', 'Bracket', 'Cable set'].map((name, index) => (
        <Text key={name} x={16} y={64 + index * 40}>
          {name}
        </Text>
      ))}
      <Backdrop w={220} h={172} className="drawer-dim" />
      <g className="drawer-panel">
        <path
          d="M0 172V54a18 18 0 0 1 18-18h184a18 18 0 0 1 18 18v118z"
          vectorEffect="non-scaling-stroke"
          className="fill-popover stroke-border"
        />
        <rect x="90" y="44" width="40" height="4" rx="2" className="fill-foreground/16" />
        <Label x={16} y={66}>
          Share order
        </Label>
        <Icon of={MailIcon} x={24} y={94} />
        <Text x={42} y={94}>
          Send by email
        </Text>
        <Icon of={LinkIcon} x={24} y={120} />
        <Text x={42} y={120}>
          Copy link
        </Text>
        <Btn x={140} y={130} w={64} look="main">
          Done
        </Btn>
      </g>
      <g className="drawer-touch">
        <Tap x={110} y={62} className="drawer-finger" />
      </g>
    </Window>
  ),
});
