'use client';

import { FolderIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const from = 'Photos 2026';

export function Tree10() {
  const [folder, setFolder] = useState(from);
  const [movedTo, setMovedTo] = useState('');

  return (
    <div className="flex flex-col items-center gap-3">
      <Dialog onOpenChange={(isOpen) => isOpen && setFolder(from)}>
        <DialogTrigger render={<Button variant="outline" />}>Move 3 photos…</DialogTrigger>
        <DialogPopup className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Move 3 photos</DialogTitle>
            <DialogDescription>They are in {from} now.</DialogDescription>
          </DialogHeader>
          <DialogPanel className="min-h-72 px-4">
            <Tree
              aria-label="Folders"
              defaultOpen={['Dublin', 'Rack A4']}
              onValueChange={setFolder}
              value={folder}
            >
              <TreeItem icon={<FolderIcon />} label="Dublin" value="Dublin">
                <TreeItem icon={<FolderIcon />} label="Rack A4" value="Rack A4">
                  <TreeItem icon={<FolderIcon />} label="Before the move" value="Before the move" />
                  <TreeItem icon={<FolderIcon />} label="After the move" value="After the move" />
                </TreeItem>
                <TreeItem icon={<FolderIcon />} label="Rack A5" value="Rack A5" />
              </TreeItem>
              <TreeItem icon={<FolderIcon />} label="Leeds" value="Leeds">
                <TreeItem icon={<FolderIcon />} label="Rack C1" value="Rack C1" />
              </TreeItem>
              <TreeItem icon={<FolderIcon />} label={from} value={from} />
            </Tree>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <DialogClose
              disabled={folder === from}
              onClick={() => setMovedTo(folder)}
              render={<Button />}
            >
              Move photos
            </DialogClose>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
      <p aria-live="polite" className="min-h-5 text-muted-foreground text-sm">
        {movedTo !== '' && `Moved to ${movedTo}`}
      </p>
    </div>
  );
}
