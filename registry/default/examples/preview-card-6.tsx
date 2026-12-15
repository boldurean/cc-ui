import { ClockIcon, MailIcon, PhoneIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const contacts = [
  { icon: PhoneIcon, name: 'Phone', value: '0113 496 0142' },
  { icon: MailIcon, name: 'Email', value: 'tim.collins@example.com' },
  { icon: ClockIcon, name: 'Now', value: 'On the road until 15:00' },
];

const PersonCard = () => (
  <div className="flex flex-col gap-4">
    <div className="flex items-center gap-3">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(11)]">
        <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
          TC
        </AvatarFallback>
      </Avatar>
      <div>
        <p className="font-semibold text-base leading-5">Tim Collins</p>
        <p className="text-muted-foreground">Field engineer, Dublin</p>
      </div>
    </div>
    <dl className="flex flex-col gap-2 border-t pt-3.5">
      {contacts.map(({ icon: Icon, name, value }) => (
        <div className="flex items-center gap-2.5" key={name}>
          <dt>
            <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
            <span className="sr-only">{name}</span>
          </dt>
          <dd className="min-w-0 truncate tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export function PreviewCard6() {
  return (
    <dl className="w-full max-w-82 rounded-xl bg-muted px-4 text-sm">
      <div className="flex justify-between gap-4 py-2.5">
        <dt className="text-muted-foreground">Route</dt>
        <dd className="text-end">Leeds, Bristol, Dublin</dd>
      </div>
      <div className="flex justify-between gap-4 border-t py-2.5">
        <dt className="text-muted-foreground">Field engineer</dt>
        <dd>
          <PreviewCard>
            <PreviewCardTrigger className={linkClassName} href="#tim-collins">
              Tim Collins
            </PreviewCardTrigger>
            <PreviewCardPopup align="end" className="w-68" sideOffset={8}>
              <PersonCard />
            </PreviewCardPopup>
          </PreviewCard>
        </dd>
      </div>
    </dl>
  );
}
