import type { ReactNode } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const line = 'fill-none stroke-muted-foreground';
const sheet = 'fill-background stroke-muted-foreground';
const shade = 'fill-foreground/8 stroke-muted-foreground';

const Photo = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" className="w-32 rounded-lg bg-muted" viewBox="0 0 128 148">
    {children}
  </svg>
);

const Floor = () => <rect className="fill-foreground/8" height="12" width="128" y="136" />;

const servers = [
  { top: 49, light: 'fill-muted-foreground', size: 1.5 },
  { top: 69, light: 'fill-destructive', size: 2.5 },
  { top: 89, light: 'fill-muted-foreground', size: 1.5 },
];

const RackPhoto = () => (
  <Photo>
    <Floor />
    <rect className={sheet} height="126" rx="3" strokeWidth="1.5" width="66" x="31" y="14" />
    <path className={line} d="M38 14v126M90 14v126" />
    <path className={shade} d="M38 21h52v8H38zM38 33h52v8H38zM38 117h52v16H38z" />
    <path className={line} d="M43 25h30M43 37h30" strokeDasharray="2 2" strokeWidth="2" />
    {servers.map(({ top, light, size }) => (
      <g key={top}>
        <path
          className={sheet}
          d={`M38 ${top}h52v16H38zM46 ${top}v16M54 ${top}v16M62 ${top}v16M70 ${top}v16M78 ${top}v16`}
        />
        <circle className={light} cx="84" cy={top + 8} r={size} />
      </g>
    ))}
    <path className={line} d="M44 125h24" strokeLinecap="round" strokeWidth="1.5" />
  </Photo>
);

const DiskPhoto = () => (
  <Photo>
    <rect className={shade} height="84" strokeWidth="1.5" width="140" x="-6" y="28" />
    {[4.5, 29.5, 79.5, 104.5].map((left) => (
      <g key={left}>
        <rect className={sheet} height="67" rx="2" width="20" x={left} y="36.5" />
        <path className={line} d={`M${left + 5.5} 44h9`} strokeLinecap="round" strokeWidth="2" />
        <circle className="fill-muted-foreground" cx={left + 10} cy="95" r="2" />
      </g>
    ))}
    <rect className="fill-muted-foreground" height="67" rx="2" width="20" x="54.5" y="36.5" />
    <rect className={sheet} height="72" rx="2" strokeWidth="1.5" width="23" x="53" y="58" />
    <path className={line} d="M60 66h9" strokeLinecap="round" strokeWidth="2" />
    <circle className="fill-destructive" cx="64.5" cy="120" r="3" />
  </Photo>
);

const CablePhoto = () => (
  <Photo>
    <Floor />
    <rect className={sheet} height="126" rx="3" strokeWidth="1.5" width="104" x="12" y="14" />
    <path className={line} d="M20 14v126M108 14v126" />
    <path className={line} d="M26 30h76M26 46h76M26 62h76" strokeDasharray="6 4" strokeWidth="6" />
    <path
      className={`${line} opacity-64`}
      d="M29 33c0 40 12 40 12 103M39 49c0 30 8 40 8 87M89 33c0 40-12 40-12 103M99 49c0 40-16 40-16 87"
      strokeLinecap="round"
      strokeWidth="2"
    />
  </Photo>
);

const photos = [
  { name: 'Rack B4', Drawing: RackPhoto },
  { name: 'Disk 3, coming out', Drawing: DiskPhoto },
  { name: 'Cables at the back', Drawing: CablePhoto },
];

export function ScrollArea8() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Photos from Tim</FrameTitle>
        <p className="text-muted-foreground text-sm">Today, 14:10</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScrollArea
          className="rounded-[calc(var(--radius-xl)-1px)]"
          overscrollContain
          scrollbarGutter
        >
          <ul className="flex w-max gap-2 p-3">
            {photos.map(({ name, Drawing }) => (
              <li key={name}>
                <figure className="flex flex-col gap-2">
                  <Drawing />
                  <figcaption className="text-muted-foreground text-xs leading-4">
                    {name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
