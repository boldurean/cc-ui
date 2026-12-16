import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const weeks = [46, 47, 48, 49, 50] as const;

const parts = [
  { name: 'Patch cable', used: { 46: 84, 47: 62, 48: 71, 49: 120, 50: 96 } },
  { name: 'Fiber cable', used: { 46: 24, 47: 18, 48: 36, 49: 28, 50: 22 } },
  { name: 'Rail kit, 1U', used: { 46: 10, 47: 6, 48: 8, 49: 12, 50: 9 } },
  { name: 'SSD, 960 GB', used: { 46: 6, 47: 9, 48: 4, 49: 12, 50: 7 } },
];

// The first column takes the color of its row and casts a soft shade once the weeks go under it.
const firstColumn =
  'sticky start-0 z-10 bg-inherit bg-clip-padding after:pointer-events-none after:absolute after:inset-y-0 after:start-full after:w-3 after:bg-linear-to-r after:from-foreground/8 after:to-transparent after:opacity-0 after:transition-opacity in-data-overflow-x-start:after:opacity-100 rtl:after:bg-linear-to-l';

export function ScrollArea7() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Used per week</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="p-0">
        {/* Only the far side fades, so the first column stays sharp. */}
        <ScrollArea
          className="rounded-[calc(var(--radius-xl)-1px)] **:data-[slot=scroll-area-viewport]:mask-l-from-100%"
          overscrollContain
          scrollbarGutter
          scrollFade
        >
          {/* The table brings its own scroll box, here the scroll area does that work. */}
          <Table
            aria-label="Used per week"
            className="w-max min-w-full"
            render={<div className="contents" />}
          >
            <TableHeader>
              <TableRow className="bg-background">
                <TableHead className={firstColumn} scope="col">
                  Part
                </TableHead>
                {weeks.map((week) => (
                  <TableHead className="text-right" key={week} scope="col">
                    Week {week}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {parts.map(({ name, used }) => (
                <TableRow className="bg-background" key={name}>
                  <TableHead className={`${firstColumn} pe-6 text-foreground`} scope="row">
                    {name}
                  </TableHead>
                  {weeks.map((week) => (
                    <TableCell className="text-right" key={week}>
                      {used[week]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
