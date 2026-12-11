'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';

const savingMs = 1600;

// Press Save: the button blocks a second press, keeps its width and shows the loader in place.
export const ButtonSaving = () => {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), savingMs);
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" disabled={saving}>
        Cancel
      </Button>
      <Button loading={saving} onClick={save}>
        Save changes
      </Button>
    </div>
  );
};
