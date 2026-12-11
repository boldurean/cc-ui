import { DownloadIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function Button16() {
  return (
    <Button>
      <DownloadIcon aria-hidden="true" />
      Download
    </Button>
  );
}
