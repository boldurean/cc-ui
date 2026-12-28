import { ClockIcon } from 'lucide-react';
import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Icon, Lit, Ring, Text } from '@/drawings/ui';

const loop = 7;
const taken = 2.4;
const firstDigit = 5.6;
const secondDigit = 5.95;
const thirdDigit = 6.3;
const later = ['09:30', '09:45', '10:00', '10:15'];

export const { Hero, Compact } = makeDrawing({
  name: 'time-field',
  loop,
  width: 200,
  height: 172,
  scale: 1.5,
  tracks: {
    list: shown(loop, 0, taken),
    one: shown(loop, firstDigit, secondDigit),
    result: shown(loop, taken, firstDigit),
    three: shown(loop, 0, taken),
    two: shown(loop, secondDigit, thirdDigit),
  },
  part: (
    <>
      <Box h={36} look="field" w={200} x={0} y={0} />
      <Ring className="time-field-three" h={36} w={200} x={0} y={0} />
      <Text className="time-field-one" x={13} y={18}>
        9
      </Text>
      <Text className="time-field-two" x={13} y={18}>
        93
      </Text>
      <Text className="time-field-three" x={13} y={18}>
        930
      </Text>
      <Text className="time-field-result" x={13} y={18}>
        09:30
      </Text>
      <Icon className="text-muted-foreground" of={ClockIcon} x={180} y={18} />
      <g className="time-field-list">
        <Box h={124} look="popup" r={12} w={200} x={0} y={42} />
        <Lit w={192} x={4} y={46} />
        {later.map((time, index) => (
          <Text key={time} x={13} y={60 + index * 29}>
            {time}
          </Text>
        ))}
      </g>
    </>
  ),
});
