'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadList,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Stock = { name: string; size: number; rows: number; leftOut: number[] };

const firstStock: Stock = {
  leftOut: [17, 204, 311],
  name: 'Stock Dublin, December.csv',
  rows: 412,
  size: 148_000,
};

// The first row holds the names of the columns. A row without a part number is left out.
const readStock = async (file: File): Promise<Stock> => {
  const [, ...rows] = (await file.text()).trim().split('\n');
  const leftOut = rows.flatMap((row, index) => (/^\s*[^\s,;]/.test(row) ? [] : [index + 2]));
  return { leftOut, name: file.name, rows: rows.length, size: file.size };
};

const listed = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const rowsNote = (rows: readonly number[]) => {
  const shown = rows.length > 3 ? [...rows.slice(0, 3).map(String), 'others'] : rows.map(String);
  return `No part number in ${rows.length === 1 ? 'row' : 'rows'} ${listed.format(shown)}`;
};

type ResultProps = { icon: ReactNode; name: string; note?: string; count: number };

const Result = ({ icon, name, note, count }: ResultProps) => (
  <li className="flex min-h-11 items-center gap-3 border-t py-2 text-sm first:border-t-0">
    {icon}
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="font-medium">{name}</span>
      {note !== undefined && <span className="text-muted-foreground text-xs">{note}</span>}
    </span>
    <span className="font-medium tabular-nums">{count}</span>
  </li>
);

export function FileUpload12() {
  const [stock, setStock] = useState(firstStock);
  const { leftOut, name, rows, size } = stock;
  const ready = rows - leftOut.length;

  const read = async ([file]: File[]) => {
    if (file !== undefined) setStock(await readStock(file));
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Import stock</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2 pb-2">
        <FileUpload accept=".csv" onFilesAdd={read}>
          <FileUploadList className="rounded-xl border border-input px-3">
            <FileUploadItem>
              <FileUploadItemIcon name={name} />
              <FileUploadItemContent>
                <FileUploadItemName>{name}</FileUploadItemName>
                <FileUploadItemNote>
                  {rows} rows read, {fileSize(size)}
                </FileUploadItemNote>
              </FileUploadItemContent>
              <FileUploadTrigger>Replace</FileUploadTrigger>
            </FileUploadItem>
          </FileUploadList>
        </FileUpload>
        <ul aria-live="polite">
          <Result
            count={ready}
            icon={<CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />}
            name="Parts to import"
          />
          {leftOut.length > 0 && (
            <Result
              count={leftOut.length}
              icon={<XIcon aria-hidden="true" className="size-4 text-destructive-foreground" />}
              name="Rows left out"
              note={rowsNote(leftOut)}
            />
          )}
        </ul>
      </CardPanel>
      <CardFooter className="@max-xs:flex-wrap @max-xs:*:data-[slot=button]:flex-1">
        <CardDescription className="@max-xs:basis-full!">Nothing is saved yet</CardDescription>
        <Button variant="outline">Cancel</Button>
        <Button disabled={ready === 0}>Import {ready} parts</Button>
      </CardFooter>
    </Card>
  );
}
