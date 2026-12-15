import { FileTextIcon, ImageIcon, PaperclipIcon, PencilIcon } from 'lucide-react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const kinds = [
  {
    name: 'Rack photos',
    size: 38.2,
    icon: ImageIcon,
    bar: 'bg-cobalt-500',
    tile: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    name: 'Network plans',
    size: 21.6,
    icon: PencilIcon,
    bar: 'bg-iris-500',
    tile: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Delivery notes',
    size: 9.4,
    icon: FileTextIcon,
    bar: 'bg-jade-500',
    tile: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Everything else',
    size: 3.2,
    icon: PaperclipIcon,
    bar: 'bg-muted-foreground/64',
    tile: 'bg-muted text-muted-foreground',
  },
];

const space = 100;
const used = kinds.reduce((sum, { size }) => sum + size, 0);
const usedText = `${used.toLocaleString('en')} of ${space} GB`;

const KindRow = ({ name, size, icon: Icon, tile }: (typeof kinds)[number]) => (
  <div className="flex items-center gap-3 text-sm">
    <dt className="flex flex-1 items-center gap-3 font-medium">
      <span className={`flex size-7 shrink-0 items-center justify-center rounded-md ${tile}`}>
        <Icon aria-hidden="true" className="size-4" />
      </span>
      {name}
    </dt>
    <dd className="tabular-nums">{size} GB</dd>
  </div>
);

export function Meter10() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Shared files</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">{usedText}</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Meter aria-label="Space used" aria-valuetext={usedText} max={space} value={used}>
          <MeterTrack className="h-5 rounded-sm">
            <MeterIndicator className="flex gap-0.5 bg-transparent">
              {kinds.map(({ name, size, bar }) => (
                <span className={`basis-0 ${bar}`} key={name} style={{ flexGrow: size }} />
              ))}
            </MeterIndicator>
          </MeterTrack>
        </Meter>
        <dl className="flex flex-col gap-2.5">
          {kinds.map((kind) => (
            <KindRow key={kind.name} {...kind} />
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
