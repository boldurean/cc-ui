import { CheckIcon, PackageIcon, XIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';

const effects = [
  {
    title: 'Stops today',
    Icon: XIcon,
    names: ['New orders', 'Stock count every night', 'Delivery times'],
  },
  {
    title: 'Stays here',
    Icon: CheckIcon,
    names: ['Orders you sent', 'Old invoices', 'Prices up to today'],
  },
];

const Line = () => <span className="flex-1 border-foreground/24 border-t border-dashed" />;

// Says the same as the title, so screen readers skip it, and so does a very narrow phone.
const CutLink = () => (
  <div
    aria-hidden="true"
    className="flex items-center gap-3 rounded-lg bg-muted p-3 font-medium text-sm @max-2xs:hidden"
  >
    <span className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-lg border bg-background">
        <PackageIcon className="size-4" />
      </span>
      Your orders
    </span>
    <span className="flex flex-1 items-center gap-2">
      <Line />
      <XIcon className="size-4 shrink-0 text-muted-foreground" />
      <Line />
    </span>
    <span className="flex items-center gap-2.5">
      Northlink
      <Avatar className="rounded-lg">
        <AvatarFallback>NL</AvatarFallback>
      </Avatar>
    </span>
  </div>
);

const Effects = () => (
  <dl className="grid grid-cols-2 gap-6 text-sm @max-md:gap-4 @max-md:text-xs">
    {effects.map(({ title, Icon, names }) => (
      <div className="flex flex-col gap-2" key={title}>
        <dt className="text-muted-foreground text-xs leading-4">{title}</dt>
        {names.map((name) => (
          <dd className="flex gap-2 @max-md:gap-1.5" key={name}>
            <Icon
              aria-hidden="true"
              className="mt-0.75 size-3.5 shrink-0 text-muted-foreground @max-md:mt-px"
            />
            {name}
          </dd>
        ))}
      </div>
    ))}
  </dl>
);

export function AlertDialog17() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
        Stop sending orders…
      </AlertDialogTrigger>
      <AlertDialogPopup>
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Stop sending orders to Northlink?</AlertDialogTitle>
          <AlertDialogDescription>
            You can connect again later. Orders you make until then are not sent.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="px-6 pb-6">
          <div className="@container flex flex-col gap-4">
            <CutLink />
            <Effects />
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep sending</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>
            Stop sending
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
