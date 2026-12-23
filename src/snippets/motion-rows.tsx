import type { Ref } from 'react';
import { AnimatedList, AnimatedListItem } from '@/registry/default/ui/animated-list';
import { FileUploadItem, FileUploadList } from '@/registry/default/ui/file-upload';

type FileRowProps = { name: string; ref?: Ref<HTMLLIElement> };

const FileRow = ({ name, ref }: FileRowProps) => (
  <FileUploadItem ref={ref} render={<AnimatedListItem />}>
    {name}
  </FileUploadItem>
);

export const Files = ({ names }: { names: readonly string[] }) => (
  <FileUploadList render={<AnimatedList />}>
    {names.map((name) => (
      <FileRow key={name} name={name} />
    ))}
  </FileUploadList>
);
