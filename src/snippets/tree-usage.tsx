import { FolderIcon } from 'lucide-react';
import { useState } from 'react';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Folder = { id: string; name: string; inside?: Folder[] };

const Item = ({ folder }: { folder: Folder }) => (
  <TreeItem icon={<FolderIcon />} label={folder.name} value={folder.id}>
    {folder.inside?.map((one) => (
      <Item folder={one} key={one.id} />
    ))}
  </TreeItem>
);

export const Folders = ({ folders }: { folders: Folder[] }) => {
  const [value, setValue] = useState('');

  return (
    <Tree aria-label="Folders" onValueChange={setValue} value={value}>
      {folders.map((folder) => (
        <Item folder={folder} key={folder.id} />
      ))}
    </Tree>
  );
};
