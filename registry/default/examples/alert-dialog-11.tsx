import { LaptopIcon, ScanBarcodeIcon, SmartphoneIcon } from 'lucide-react';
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
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';

const devices = [
  { name: 'Laptop, 14 inch', seen: 'Dublin, now', Icon: LaptopIcon, here: true },
  { name: 'Work phone', seen: 'Dublin, yesterday at 17:40', Icon: SmartphoneIcon, here: false },
  { name: 'Scanner 4', seen: 'Cork, 2 December', Icon: ScanBarcodeIcon, here: false },
];

export function AlertDialog11() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Sign out everywhere…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-2">
          <AlertDialogTitle>Sign out everywhere?</AlertDialogTitle>
          <AlertDialogDescription>
            All three devices ask for your password again. That includes this laptop.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <ul className="px-6 pb-4">
          {devices.map(({ name, seen, Icon, here }) => (
            <li className="flex items-center gap-3 border-t py-2.5 first:border-t-0" key={name}>
              <Icon aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm leading-5">{name}</p>
                <p className="text-muted-foreground text-xs leading-4">{seen}</p>
              </div>
              {here && <Badge variant="secondary">You are here</Badge>}
            </li>
          ))}
        </ul>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>Stay signed in</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Sign out on all three</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
