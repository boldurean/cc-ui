import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const houses = [
  { x: 24, y: 18, width: 46, height: 32 },
  { x: 110, y: 16, width: 32, height: 30 },
  { x: 226, y: 18, width: 38, height: 26 },
  { x: 24, y: 96, width: 42, height: 14 },
  { x: 110, y: 102, width: 54, height: 12 },
  { x: 230, y: 86, width: 34, height: 24 },
];

const TinyMap = () => (
  <svg
    aria-label="Map with a pin on Harbour Lane"
    className="w-full rounded-md bg-muted"
    role="img"
    viewBox="0 0 286 124"
  >
    <g className="fill-none stroke-popover">
      <path d="M0 80C70 72 110 94 170 80S250 62 286 68" strokeWidth="9" />
      <path d="M92 0C96 40 84 80 90 124M208 0C202 40 214 80 208 124" strokeWidth="7" />
    </g>
    <g className="fill-foreground/8">
      {houses.map((house) => (
        <rect key={`${house.x}-${house.y}`} rx="4" {...house} />
      ))}
    </g>
    <circle className="fill-primary/12" cx="168" cy="80" r="13" />
    <path
      className="fill-primary stroke-popover"
      d="M168 81C168 81 155 68 155 57A13 13 0 0 1 181 57C181 68 168 81 168 81Z"
      strokeWidth="2"
    />
    <circle className="fill-popover" cx="168" cy="57" r="4.5" />
  </svg>
);

const SiteCard = () => (
  <div className="flex flex-col gap-3">
    <div className="-mx-3 -mt-3">
      <TinyMap />
    </div>
    <div>
      <p className="font-semibold text-base leading-5">Dublin</p>
      <p className="text-muted-foreground">40 Harbour Lane</p>
    </div>
    <div className="flex justify-between gap-3 border-t pt-2.5">
      <p>Open until 17:00</p>
      <p className="text-muted-foreground">2 loading docks free</p>
    </div>
  </div>
);

export function PreviewCard7() {
  return (
    <p className="w-full max-w-82 text-sm">
      Take six boxes to Cork, then bring the old laptops back to{' '}
      <PreviewCard>
        <PreviewCardTrigger className={linkClassName} href="#dublin">
          Dublin
        </PreviewCardTrigger>
        <PreviewCardPopup align="start" className="w-74">
          <SiteCard />
        </PreviewCardPopup>
      </PreviewCard>
      .
    </p>
  );
}
