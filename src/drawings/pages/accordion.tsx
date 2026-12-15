import { across, hidden, makeDrawing, moves, pressed, shown } from '@/drawings/kit';
import { Chevron, Label, Quiet, Rule, Tap } from '@/drawings/ui';

// Open one section, and the one before closes.
const loop = 7;
const questions = [
  {
    key: 'first',
    name: 'When does my order ship?',
    answer: 'The same day, if you order before 15:00.',
  },
  { key: 'second', name: 'Can I change the site?', answer: 'Yes, until the order is packed.' },
  { key: 'third', name: 'How do I return a part?', answer: '' },
];

export const { Hero, Compact } = makeDrawing({
  name: 'accordion',
  loop,
  width: 330,
  height: 156,
  scale: 1.35,
  tracks: {
    first: hidden(loop, 3, 6.4),
    'first-shut': shown(loop, 3, 6.4),
    second: shown(loop, 3, 6.4),
    'second-shut': hidden(loop, 3, 6.4),
    // An answer leaves before the rows move and the next one comes once they stand.
    'first-answer': hidden(loop, 2.85, 6.7),
    'second-answer': shown(loop, 3.3, 6.2),
    slide: moves(loop, 0.3, [3, across(0)], [6.4, across(0, -32)]),
    tap: pressed(loop, 3),
    'tap-first': pressed(loop, 6.4),
  },
  part: (
    <>
      <Label x={0} y={20}>
        {questions.at(0)?.name}
      </Label>
      <Chevron x={320} y={20} open="accordion-first" closed="accordion-first-shut" />
      <Quiet x={0} y={48} className="accordion-first-answer">
        {questions.at(0)?.answer}
      </Quiet>
      <g className="accordion-slide">
        <Rule d="M0 72.5h330" />
        <Label x={0} y={92}>
          {questions.at(1)?.name}
        </Label>
        <Chevron x={320} y={92} open="accordion-second" closed="accordion-second-shut" />
        <Quiet x={0} y={120} className="accordion-second-answer">
          {questions.at(1)?.answer}
        </Quiet>
        <Tap x={320} y={92} className="accordion-tap" />
      </g>
      <Rule d="M0 112.5h330" />
      <Label x={0} y={134}>
        {questions.at(2)?.name}
      </Label>
      <Chevron x={320} y={134} open="hidden" closed="" />
      <Tap x={320} y={20} className="accordion-tap-first" />
    </>
  ),
});
