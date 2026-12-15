import { makeDrawing, shown } from '@/drawings/kit';
import { Box, Fact, Label, Quiet, Text } from '@/drawings/ui';

// A glimpse of what is behind a link, without leaving the page.
const loop = 6.4;

export const { Hero, Compact } = makeDrawing({
  name: 'preview-card',
  loop,
  width: 310,
  height: 164,
  scale: 1.3,
  tracks: {
    open: shown(loop, 0, 3.2),
    rest: shown(loop, 0, 3),
  },
  part: (
    <>
      <Quiet x={0} y={12}>
        Waiting for
      </Quiet>
      <Label x={68} y={12} className="fill-docs-ink">
        PO-48213
      </Label>
      <path d="M68 21.5h68" className="stroke-docs-ink" vectorEffect="non-scaling-stroke" />
      <Quiet x={140} y={12}>
        from Hartmann
      </Quiet>
      <g className="preview-card-open">
        <Box x={60} y={30} w={250} h={134} look="popup" r={12} />
        <Label x={76} y={52}>
          PO-48213
        </Label>
        <rect
          x="236"
          y="42"
          width="58"
          height="20"
          rx="6"
          className="fill-success/8 dark:fill-success/16"
        />
        <Text
          x={265}
          y={52}
          size={12}
          anchor="middle"
          className="fill-success-foreground font-medium"
        >
          Shipped
        </Text>
        <Fact x={76} end={294} y={84} name="Supplier">
          Hartmann
        </Fact>
        <Fact x={76} end={294} y={112} name="Total">
          €1,250.00
        </Fact>
        <Fact x={76} end={294} y={140} name="Arrives">
          Friday, 18 December
        </Fact>
      </g>
      <path
        d="M132 17v13l3.2-3 2 4.6 2.4-1-2-4.5h4.3z"
        vectorEffect="non-scaling-stroke"
        className="preview-card-rest fill-foreground stroke-background"
      />
    </>
  ),
});
