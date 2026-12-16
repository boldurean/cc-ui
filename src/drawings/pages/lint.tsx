import { CircleAlertIcon, CircleCheckIcon } from 'lucide-react';
import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Btn, Icon, Quiet, Text } from '@/drawings/ui';

// The linter marks a button, says what is wrong with it and how to fix it. Once the label names the
// result, the mark is gone, in the code and on the screen.
const loop = 9;
const size = 13;
const codeAt = (letters: number) => 14 + letters * size * 0.6;
const tag = '<Button>';

const CodeLine = ({ words, className }: { words: string; className: string }) => (
  <g className={className}>
    <Text x={codeAt(tag.length)} y={20} size={size} className="font-mono">
      {words}
    </Text>
    <Quiet x={codeAt(tag.length + words.length)} y={20} size={size} className="font-mono">
      {'</Button>'}
    </Quiet>
  </g>
);

// The wave under the code, one bow for each of its quarters of a letter pair.
const wave = `M${codeAt(0)} 32q2-3 4 0${'t4 0'.repeat(14)}`;

export const { Hero, Compact } = makeDrawing({
  name: 'lint',
  loop,
  width: 340,
  height: 150,
  scale: 1.3,
  tracks: {
    found: shown(loop, 0, 4.6),
    fixed: shown(loop, 4.8, loop - 0.4),
  },
  part: (
    <>
      <Box x={0} y={0} w={340} h={42} look="muted" />
      <Quiet x={codeAt(0)} y={20} size={size} className="font-mono">
        {tag}
      </Quiet>
      <CodeLine words="OK" className="lint-found" />
      <CodeLine words="Send order" className="lint-fixed" />
      <path d={wave} strokeWidth="1.4" className="lint-found stroke-destructive" />
      <Box x={0} y={50} w={340} h={54} look="popup" />
      <g className="lint-found">
        <Icon of={CircleAlertIcon} x={22} y={67} className="text-destructive" />
        <Text x={38} y={67} size={size}>
          “OK” leaves people to guess what happens.
        </Text>
        <Quiet x={38} y={87} size={size}>
          Start with a verb and name the result.
        </Quiet>
      </g>
      <g className="lint-fixed">
        <Icon of={CircleCheckIcon} x={22} y={77} className="text-success" />
        <Text x={38} y={77} size={size}>
          No problems found
        </Text>
      </g>
      <Btn x={0} y={116} w={46} look="main" className="lint-found">
        OK
      </Btn>
      <Btn x={0} y={116} w={98} look="main" className="lint-fixed">
        Send order
      </Btn>
    </>
  ),
});
