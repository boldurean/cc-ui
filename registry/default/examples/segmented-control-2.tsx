'use client';

import { FileSpreadsheetIcon, FileTextIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const fileTypes = {
  pdf: { name: 'PDF', file: 'orders-december.pdf', size: '212 KB', Icon: FileTextIcon },
  excel: { name: 'Excel', file: 'orders-december.xlsx', size: '48 KB', Icon: FileSpreadsheetIcon },
  csv: { name: 'CSV', file: 'orders-december.csv', size: '9 KB', Icon: FileTextIcon },
};

type FileType = keyof typeof fileTypes;

export function SegmentedControl2() {
  const [fileType, setFileType] = useState<FileType>('excel');
  const labelId = useId();
  const { file, size, Icon } = fileTypes[fileType];

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Export orders…</DialogTrigger>
      <DialogPopup className="sm:max-w-90" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Export orders</DialogTitle>
        </DialogHeader>
        <DialogPanel>
          <p className="mb-2 font-medium text-sm leading-5" id={labelId}>
            File type
          </p>
          <SegmentedControl
            aria-labelledby={labelId}
            className="w-full"
            render={
              <RadioGroupPrimitive
                onValueChange={(value) => setFileType(value as FileType)}
                value={fileType}
              />
            }
          >
            {Object.entries(fileTypes).map(([id, { name }]) => (
              <SegmentedControlItem
                className="flex-1"
                key={id}
                render={<RadioPrimitive.Root value={id} />}
              >
                {name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <div aria-live="polite" className="mt-4 flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
              <Icon aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="font-medium text-sm leading-5">{file}</p>
              <p className="text-muted-foreground text-xs leading-4">63 orders, {size}</p>
            </div>
          </div>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Export</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
