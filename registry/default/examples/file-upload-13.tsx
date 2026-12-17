'use client';

import { useState } from 'react';
import { fileSize, type RefusedFile } from '@/registry/default/lib/files';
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
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

const space = 10_000_000_000;
const oldLogs = 3_100_000_000;

export function FileUpload13() {
  const [used, setUsed] = useState(9_400_000_000);
  const [logs, setLogs] = useState(oldLogs);
  const [problem, setProblem] = useState('');
  const left = space - used;
  const isTight = left < space / 10;

  const add = (files: File[], refused: RefusedFile[]) => {
    const [tooLarge] = refused;
    setUsed(
      Math.min(
        space,
        files.reduce((sum, file) => sum + file.size, used)
      )
    );
    setProblem(tooLarge ? `${tooLarge.file.name} needs ${fileSize(tooLarge.file.size)}` : '');
  };

  const makeRoom = () => {
    setUsed(used - logs);
    setLogs(0);
    setProblem('');
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Files of Dublin</CardTitle>
        {isTight && (
          <CardAction>
            <Badge variant="warning">Almost full</Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Meter max={space} value={used}>
          <div className="flex items-center justify-between gap-2">
            <MeterLabel>Space</MeterLabel>
            <MeterValue>{() => `${fileSize(used)} of ${fileSize(space)}`}</MeterValue>
          </div>
          <MeterTrack className="rounded-full">
            <MeterIndicator className={isTight ? 'bg-warning' : undefined} />
          </MeterTrack>
        </Meter>
        <FileUpload maxSize={left} multiple onFilesAdd={add}>
          <FileUploadArea>
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over="Let go to add">Drop files here</FileUploadTitle>
              <FileUploadDescription
                className={problem === '' ? undefined : 'text-destructive-foreground'}
              >
                {problem === ''
                  ? `Up to ${fileSize(left)} fits`
                  : `${problem}, ${fileSize(left)} is left`}
              </FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose files</FileUploadTrigger>
          </FileUploadArea>
        </FileUpload>
      </CardPanel>
      <CardFooter>
        <CardDescription>
          {logs > 0
            ? `Logs older than a year take ${fileSize(logs)}`
            : 'The old logs are in the archive'}
        </CardDescription>
        <Button disabled={logs === 0} onClick={makeRoom} variant="outline">
          Move to the archive
        </Button>
      </CardFooter>
    </Card>
  );
}
