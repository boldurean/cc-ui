'use client';

import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

export function FileUpload2() {
  return (
    <Field className="w-full max-w-md">
      <FieldLabel>Delivery note</FieldLabel>
      <FileUpload accept=".pdf,image/*" maxSize={10_000_000}>
        <FileUploadArea variant="compact">
          <FileUploadPapers />
          <FileUploadHeader>
            <FileUploadTitle over="Let go to add">Drop the note here</FileUploadTitle>
            <FileUploadDescription>PDF or photo, up to 10 MB</FileUploadDescription>
          </FileUploadHeader>
          <FileUploadTrigger>Choose file</FileUploadTrigger>
        </FileUploadArea>
      </FileUpload>
      <FieldDescription>The signed page is enough</FieldDescription>
    </Field>
  );
}
