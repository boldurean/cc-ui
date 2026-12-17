import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

export function FileUpload3() {
  return (
    <FileUpload className="max-w-md" disabled>
      <FileUploadArea>
        <FileUploadPapers />
        <FileUploadHeader>
          <FileUploadTitle>The order is closed</FileUploadTitle>
          <FileUploadDescription>Open it again to add files</FileUploadDescription>
        </FileUploadHeader>
        <FileUploadTrigger>Choose files</FileUploadTrigger>
      </FileUploadArea>
    </FileUpload>
  );
}
