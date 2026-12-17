'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadList,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Version = { number: number; by: string };

const firstVersions: Version[] = [
  { by: 'Fergal Coffey, yesterday at 16:20', number: 3 },
  { by: 'Vasilii Boldurean, 9 December', number: 2 },
  { by: 'Fergal Coffey, 2 December', number: 1 },
];

export function FileUpload19() {
  const [versions, setVersions] = useState(firstVersions);
  const next = versions.length + 1;

  const add = (files: File[]) => {
    if (files.length > 0) setVersions([{ by: 'You, just now', number: next }, ...versions]);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Support contract</CardTitle>
        <CardDescription>With Northlink, until 31 December 2027</CardDescription>
        <CardAction>
          <Badge variant="secondary">Version {versions.length}</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUpload accept=".pdf" onFilesAdd={add}>
          <FileUploadArea variant="compact">
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over={`Let go to save version ${next}`}>
                Drop a new version
              </FileUploadTitle>
              <FileUploadDescription>PDF, the old ones stay</FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose file</FileUploadTrigger>
          </FileUploadArea>
          <FileUploadList>
            {versions.map(({ by, number }, index) => (
              <FileUploadItem key={number}>
                <FileUploadItemIcon
                  className={index === 0 ? undefined : 'opacity-64'}
                  name="Contract.pdf"
                />
                <FileUploadItemContent>
                  <FileUploadItemName>Version {number}</FileUploadItemName>
                  <FileUploadItemNote>{by}</FileUploadItemNote>
                </FileUploadItemContent>
                {index === 0 ? (
                  <Badge variant="success">In use</Badge>
                ) : (
                  <Button aria-label={`Open version ${number}`} size="sm" variant="ghost">
                    Open
                  </Button>
                )}
              </FileUploadItem>
            ))}
          </FileUploadList>
        </FileUpload>
      </CardPanel>
    </Card>
  );
}
