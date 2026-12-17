'use client';

import { useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';
import { Input } from '@/registry/default/ui/input';

const fullRacks = [168, 194, 220, 246];
const freeRacks = [168, 194, 220];

// A drawing, so the scene needs no picture file. Another plan shows itself.
const PlanDrawing = () => (
  <svg aria-hidden="true" className="h-38 w-full fill-none" viewBox="0 0 320 152">
    <rect
      className="fill-background stroke-foreground"
      height="150"
      rx="4"
      strokeWidth="2"
      width="318"
      x="1"
      y="1"
    />
    <path className="stroke-foreground" d="M1 100h70M110 100h30M140 100v51" strokeWidth="2" />
    <path className="stroke-foreground/50" d="M110 100a39 39 0 0 0-39-39" strokeDasharray="3 3" />
    <rect className="fill-muted stroke-foreground/50" height="18" width="62" x="24" y="24" />
    {fullRacks.map((x) => (
      <rect
        className="fill-primary/16 stroke-primary"
        height="44"
        key={x}
        width="22"
        x={x}
        y="20"
      />
    ))}
    {freeRacks.map((x) => (
      <rect
        className="fill-muted stroke-foreground/50"
        height="44"
        key={x}
        width="22"
        x={x}
        y="88"
      />
    ))}
  </svg>
);

type Plan = { name: string; note: string; file?: File };

const firstPlan: Plan = { name: 'Hall 2.png', note: '2.1 MB' };

export const FileUpload15 = () => {
  const [plan, setPlan] = useState(firstPlan);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Add a floor plan…</DialogTrigger>
      <DialogPopup className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Add a floor plan</DialogTitle>
          <DialogDescription>Hall 2, Dublin</DialogDescription>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-4">
          <FileUpload
            accept="image/*"
            onFilesAdd={([file]) =>
              file !== undefined && setPlan({ file, name: file.name, note: fileSize(file.size) })
            }
          >
            <div className="overflow-hidden rounded-xl border border-input">
              <div className="bg-muted p-4">
                {plan.file ? (
                  <FileUploadItemIcon
                    className="h-38 w-full *:[img]:object-contain"
                    file={plan.file}
                    name={plan.name}
                  />
                ) : (
                  <PlanDrawing />
                )}
              </div>
              <ul className="border-t px-3">
                <FileUploadItem>
                  <FileUploadItemIcon file={plan.file} name={plan.name} />
                  <FileUploadItemContent>
                    <FileUploadItemName>{plan.name}</FileUploadItemName>
                    <FileUploadItemNote>{plan.note}</FileUploadItemNote>
                  </FileUploadItemContent>
                  <FileUploadTrigger>Replace</FileUploadTrigger>
                </FileUploadItem>
              </ul>
            </div>
          </FileUpload>
          <Field>
            <FieldLabel>Name of the plan</FieldLabel>
            <Input defaultValue="Hall 2, from January" />
          </Field>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Add plan</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
