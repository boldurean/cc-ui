import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type OrderFilesProps = { onSend: (files: File[]) => void };

export const OrderFiles = ({ onSend }: OrderFilesProps) => (
  <FileUpload accept=".pdf,image/*" maxSize={10_000_000} multiple onFilesAdd={onSend}>
    <FileUploadArea>
      <FileUploadPapers />
      <FileUploadHeader>
        <FileUploadTitle over="Let go to add">Drop files here</FileUploadTitle>
        <FileUploadDescription>PDF or photo, up to 10 MB each</FileUploadDescription>
      </FileUploadHeader>
      <FileUploadTrigger>Choose files</FileUploadTrigger>
    </FileUploadArea>
  </FileUpload>
);
