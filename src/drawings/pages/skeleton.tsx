import { hidden, makeDrawing, moves, shown } from '@/drawings/kit';
import { Btn, Label, Quiet } from '@/drawings/ui';

// The same edges before and after: each block has the box of what replaces it.
const loop = 7;
const rows = [
  { name: 'Fergal Coffey', role: 'Buyer, Dublin', initials: 'FC', title: 68, line: 78 },
  { name: 'Tim Collins', role: 'Engineer, Cork', initials: 'TC', title: 56, line: 96 },
];

export const { Hero, Compact } = makeDrawing({
  name: 'skeleton',
  loop,
  width: 320,
  height: 108,
  scale: 1.4,
  tracks: {
    wait: hidden(loop, 3.4, 6.6),
    ready: shown(loop, 3.4, 6.6),
    band: moves(loop, 1.6, [0.4, 'translateX(-140px)'], [2, 'translateX(380px)']),
  },
  part: (id) => (
    <>
      <clipPath id={id}>
        {rows.map(({ name }, index) => (
          <circle key={name} cx="20" cy={20 + index * 64} r="20" />
        ))}
        {rows.map(({ name, title }, index) => (
          <rect key={name} x="56" y={3 + index * 64} width={title} height="14" rx="4" />
        ))}
        {rows.map(({ name, line }, index) => (
          <rect key={name} x="56" y={25 + index * 64} width={line} height="11" rx="4" />
        ))}
        {rows.map(({ name }, index) => (
          <rect key={name} x="246" y={4 + index * 64} width="74" height="32" rx="10" />
        ))}
      </clipPath>
      <g className="skeleton-wait">
        <g clipPath={`url(#${id})`}>
          <rect width="320" height="108" className="fill-foreground/8" />
          <path d="M0 -20h60l-40 150h-60z" className="skeleton-band fill-foreground/8" />
        </g>
      </g>
      <g className="skeleton-ready">
        {rows.map(({ name, role, initials }, index) => (
          <g key={name}>
            <circle cx="20" cy={20 + index * 64} r="20" className="fill-muted" />
            <Label x={20} y={20 + index * 64} size={13} anchor="middle">
              {initials}
            </Label>
            <Label x={56} y={10 + index * 64}>
              {name}
            </Label>
            <Quiet x={56} y={30 + index * 64} size={13}>
              {role}
            </Quiet>
            <Btn x={246} y={4 + index * 64} w={74}>
              Message
            </Btn>
          </g>
        ))}
      </g>
    </>
  ),
});
