import { DownloadIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';

export function ButtonStates() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button icon={<DownloadIcon aria-hidden="true" />} variant="outline">
        Download
      </Button>
      <Button icon={<DownloadIcon aria-hidden="true" />} loading variant="outline">
        Download
      </Button>
      <Button disabled icon={<DownloadIcon aria-hidden="true" />} variant="outline">
        Download
      </Button>
    </div>
  );
}
