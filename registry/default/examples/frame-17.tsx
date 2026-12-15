import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const lines = [
  { name: 'Address', value: '8 Dock Road' },
  { name: 'Open', value: '7:00 – 16:00' },
  { name: 'Site lead', value: 'Vasilii Boldurean' },
];

export function Frame17() {
  return (
    <Frame className="w-full">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Dublin</FrameTitle>
        <Button size="sm" variant="outline">
          Edit
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl className="text-sm">
          {lines.map(({ name, value }) => (
            <div
              className="flex justify-between gap-4 border-t px-4 py-3 first:border-t-0"
              key={name}
            >
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="text-end">{value}</dd>
            </div>
          ))}
        </dl>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p className="text-muted-foreground text-sm">Changed on 2 December</p>
      </FrameFooter>
    </Frame>
  );
}
