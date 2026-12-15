import { FileCodeIcon, FolderIcon } from 'lucide-react';
import { makeDrawing, opacity, shown } from '@/drawings/kit';
import { Box, Icon, Quiet, Text } from '@/drawings/ui';

// Set up once, then copy in each component: a command brings the file and what it needs. The short
// name @cc works once the app knows it, which is a step on this page.
const loop = 9;
const files = [
  { key: 'button', rows: ['button.tsx', 'loader.tsx'], at: 1.6 },
  { key: 'dialog', rows: ['dialog.tsx', 'scroll-area.tsx'], at: 5 },
];
const arrived = (second: number) =>
  opacity([0, 1], [0.2, 1], [0.4, 0], [second, 0], [second + 0.25, 1], [loop, 1]);

export const { Hero, Compact } = makeDrawing({
  name: 'installation',
  loop,
  width: 340,
  height: 164,
  scale: 1.3,
  tracks: {
    'add-button': shown(loop, 0.4, 4),
    'add-dialog': opacity([0, 1], [0.2, 1], [0.4, 0], [4, 0], [4.15, 1], [loop, 1]),
    button: arrived(1.6),
    dialog: arrived(5),
  },
  part: (
    <>
      <Box x={0} y={0} w={340} h={36} look="muted" />
      <Quiet x={14} y={18} size={13} className="font-mono">
        npx shadcn@latest add
      </Quiet>
      <Text x={186} y={18} size={13} className="installation-add-button font-mono">
        @cc/button
      </Text>
      <Text x={186} y={18} size={13} className="installation-add-dialog font-mono">
        @cc/dialog
      </Text>
      <Icon of={FolderIcon} x={16} y={60} className="text-foreground" />
      <Text x={32} y={60}>
        components/ui
      </Text>
      <path d="M16.5 72v84" className="stroke-border" />
      {files.map(({ key, rows }, group) =>
        rows.map((file, index) => {
          const y = 86 + (group * 2 + index) * 22;
          return (
            <g key={file} className={`installation-${key}`}>
              <path d={`M16.5 ${y}h12`} className="stroke-border" />
              <Icon of={FileCodeIcon} x={40} y={y} size={14} />
              <Text x={54} y={y} size={13} className="font-mono">
                {file}
              </Text>
            </g>
          );
        })
      )}
      <g className="installation-button">
        <Icon of={FileCodeIcon} x={206} y={60} size={14} />
        <Text x={220} y={60} size={13} className="font-mono">
          app.css
        </Text>
        <Quiet x={220} y={80} size={12}>
          Gets the theme once
        </Quiet>
      </g>
    </>
  ),
});
