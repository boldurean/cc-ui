import { hidden, makeDrawing, shown } from '@/drawings/kit';
import { Label, Quiet } from '@/drawings/ui';

// The photo once it loads, the initials whenever it can't.
const loop = 6.8;
const people = [
  { initials: 'LT', name: 'Luke Tracy', state: 'Photo loads' },
  { initials: 'AR', name: 'Ana Ruiz', state: 'Photo fails' },
  { initials: 'SL', name: 'Sam Lee', state: 'No photo' },
];

export const { Hero, Compact } = makeDrawing({
  name: 'avatar',
  loop,
  width: 320,
  height: 124,
  scale: 1.4,
  tracks: {
    photo: hidden(loop, 2.8, 5),
    wait: shown(loop, 2.8, 5),
  },
  part: people.map(({ initials, name, state }, index) => {
    const x = 52 + index * 108;
    return (
      <g key={name}>
        <circle cx={x} cy="36" r="36" className="fill-muted" />
        <Label x={x} y={36} size={22} anchor="middle">
          {initials}
        </Label>
        {index === 0 ? (
          <g className="avatar-photo">
            <g style={{ clipPath: `circle(36px at ${x}px 36px) view-box` }}>
              <circle cx={x} cy="36" r="36" className="fill-azure-200" />
              <path d={`M${x - 30} 80a30 28 0 0 1 60 0z`} className="fill-cobalt-700" />
              <circle cx={x} cy="33" r="13" className="fill-ember-200" />
              <path
                d={`M${x - 14} 33a14 14 0 0 1 28 0c-6 -1 -10 -4 -12 -7c-3 4 -9 7 -16 7z`}
                className="fill-gray-800"
              />
            </g>
          </g>
        ) : null}
        <Label x={x} y={92} anchor="middle">
          {name}
        </Label>
        <Quiet x={x} y={112} size={13} anchor="middle">
          {state}
        </Quiet>
      </g>
    );
  }),
});
