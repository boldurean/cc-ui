import { ScrollArea } from '@/registry/default/ui/scroll-area';

const parts = [
  'Patch cable, 1 m',
  'Patch cable, 3 m',
  'Fiber cable, 1 m',
  'Power cable set',
  'Rail kit, 1U',
  'Rail kit, 2U',
  'Cage nuts, 100',
  'Docking station',
  'SSD, 960 GB',
  'Firewall',
];

const list = (
  <ul className="flex flex-col gap-1 p-1 text-sm">
    {parts.map((part) => (
      <li className="rounded-md bg-muted px-3 py-2" key={part}>
        {part}
      </li>
    ))}
  </ul>
);

export function ScrollAreaOptions() {
  return (
    <div className="grid w-full max-w-lg gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <h4 className="font-medium text-sm">With a fade</h4>
        <ScrollArea
          className="h-48 rounded-lg border"
          scrollFade
          viewportProps={{ 'aria-label': 'Parts, with a fade', role: 'region' }}
        >
          {list}
        </ScrollArea>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="font-medium text-sm">With room for the bar</h4>
        <ScrollArea
          className="h-48 rounded-lg border"
          scrollbarGutter
          viewportProps={{ 'aria-label': 'Parts, with room for the bar', role: 'region' }}
        >
          {list}
        </ScrollArea>
      </div>
    </div>
  );
}
