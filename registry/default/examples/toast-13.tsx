'use client';

import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

const blocks = ['left', 'middle', 'right'];

const saveCount = () => toastManager.add({ title: 'Count saved', type: 'success' });

export function Toast13() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl border bg-background p-5">
      <div className="flex items-center justify-between gap-4">
        <div aria-hidden="true" className="h-3 w-1/3 rounded-full bg-muted" />
        <Button onClick={saveCount} variant="outline">
          Save count
        </Button>
      </div>
      <div aria-hidden="true" className="grid grid-cols-3 gap-3">
        {blocks.map((block) => (
          <div className="h-22 rounded-xl bg-muted" key={block} />
        ))}
      </div>
      <div aria-hidden="true" className="h-2.5 w-1/2 rounded-full bg-muted" />
    </div>
  );
}
