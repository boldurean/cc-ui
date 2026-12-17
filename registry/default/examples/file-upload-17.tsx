'use client';

import { useState } from 'react';
import type { RefusedFile } from '@/registry/default/lib/files';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
  FileUploadDescription,
  FileUploadItemIcon,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

const problems = {
  count: 'Choose one photo.',
  folder: 'Choose a photo, not a folder.',
  size: 'This photo is over 5 MB.',
  type: 'This is not a JPG or a PNG.',
};

export function FileUpload17() {
  const [photo, setPhoto] = useState<File>();
  const [problem, setProblem] = useState('');

  const add = ([file]: File[], [refused]: RefusedFile[]) => {
    setPhoto(file ?? photo);
    setProblem(file === undefined && refused ? problems[refused.reason] : '');
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Your photo</CardTitle>
      </CardHeader>
      <CardPanel>
        <FileUpload accept="image/jpeg,image/png" maxSize={5_000_000} onFilesAdd={add}>
          <div className="flex items-center gap-4">
            {photo ? (
              <FileUploadItemIcon className="size-16 rounded-full" file={photo} name={photo.name} />
            ) : (
              <Avatar className="size-16 text-xl">
                <AvatarFallback>VB</AvatarFallback>
              </Avatar>
            )}
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap gap-2">
                <FileUploadTrigger>Choose a photo</FileUploadTrigger>
                {photo && (
                  <Button onClick={() => setPhoto(undefined)} size="sm" variant="ghost">
                    Use my initials
                  </Button>
                )}
              </div>
              <FileUploadDescription
                aria-live="polite"
                className={problem === '' ? undefined : 'text-destructive-foreground'}
              >
                {problem === '' ? 'JPG or PNG, up to 5 MB' : problem}
              </FileUploadDescription>
            </div>
          </div>
        </FileUpload>
      </CardPanel>
      <CardFooter>
        <CardDescription>People see it next to your name</CardDescription>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  );
}
