import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const facts = [
  { name: 'Inside', value: '240 patch cables' },
  { name: 'Arrives', value: 'Today, 14:00 – 16:00' },
  { name: 'Total', value: '€960' },
];

const OrderCard = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-base leading-5">PO-48213</p>
        <p className="text-muted-foreground">From Hartmann to Dublin</p>
      </div>
      <Badge variant="secondary">On its way</Badge>
    </div>
    <dl className="flex flex-col gap-2 border-t pt-3">
      {facts.map(({ name, value }) => (
        <div className="flex justify-between gap-4 last:font-semibold" key={name}>
          <dt className="font-normal text-muted-foreground">{name}</dt>
          <dd className="text-end tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export function PreviewCard5() {
  return (
    <div className="flex w-full max-w-82 gap-2.5">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
        <AvatarFallback className="bg-iris-500/12 text-[.625rem] text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
          ML
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 text-sm">
        <p className="flex items-baseline gap-2 font-medium">
          Michael Lever
          <time
            className="font-normal text-muted-foreground text-xs tabular-nums"
            dateTime="2026-12-15T11:20"
          >
            11:20
          </time>
        </p>
        <p>
          <PreviewCard>
            <PreviewCardTrigger className={linkClassName} href="#po-48213">
              PO-48213
            </PreviewCardTrigger>
            <PreviewCardPopup align="start" className="w-72">
              <OrderCard />
            </PreviewCardPopup>
          </PreviewCard>{' '}
          has the patch cables, right?
        </p>
      </div>
    </div>
  );
}
