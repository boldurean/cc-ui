'use client';

import { UploadIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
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

type Paper = { name: string; file?: string; note?: string };

const firstPapers: Paper[] = [
  { file: 'Tax 2027.pdf', name: 'Tax form', note: 'Tax 2027.pdf, added on 11 December' },
  { file: 'Insurance.pdf', name: 'Insurance', note: 'Valid until 30 June 2027' },
  { name: 'Bank details' },
  { name: 'Signed contract' },
];

const PaperRow = ({ paper, onAdd }: { paper: Paper; onAdd: (file: File) => void }) => {
  const { file, name, note = 'Missing' } = paper;
  const missing = file === undefined;

  return (
    <FileUploadItem className="min-h-15">
      {missing ? (
        <span
          aria-hidden="true"
          className="size-9 shrink-0 rounded-md border border-foreground/22 border-dashed"
        />
      ) : (
        <FileUploadItemIcon name={file} />
      )}
      <FileUploadItemContent>
        <FileUploadItemName>{name}</FileUploadItemName>
        <FileUploadItemNote>{note}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUpload
        accept=".pdf"
        className="w-auto"
        onFilesAdd={([added]) => added !== undefined && onAdd(added)}
      >
        <FileUploadTrigger
          aria-label={`${missing ? 'Add file' : 'Replace'}, ${name}`}
          icon={missing ? <UploadIcon /> : undefined}
          variant={missing ? 'outline' : 'ghost'}
        >
          {missing ? 'Add file' : 'Replace'}
        </FileUploadTrigger>
      </FileUpload>
    </FileUploadItem>
  );
};

export function FileUpload8() {
  const [papers, setPapers] = useState(firstPapers);
  const done = papers.filter(({ file }) => file !== undefined).length;

  const add = (name: string, file: File) =>
    setPapers((all) =>
      all.map((paper) =>
        paper.name === name
          ? { file: file.name, name, note: `${file.name}, added just now` }
          : paper
      )
    );

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Papers from Northlink</CardTitle>
        <CardDescription>Needed before the first order</CardDescription>
        <CardAction>
          <Badge variant={done === papers.length ? 'success' : 'secondary'}>
            {done} of {papers.length}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUploadList>
          {papers.map((paper) => (
            <PaperRow key={paper.name} onAdd={(file) => add(paper.name, file)} paper={paper} />
          ))}
        </FileUploadList>
      </CardPanel>
      <CardFooter>
        <CardDescription>Each file is saved at once</CardDescription>
        <Button disabled={done === papers.length} variant="outline">
          Ask for the rest
        </Button>
      </CardFooter>
    </Card>
  );
}
