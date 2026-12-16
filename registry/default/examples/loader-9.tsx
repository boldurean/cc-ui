'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader, useLoaderVisible } from '@/registry/default/ui/loader';
import { Switch } from '@/registry/default/ui/switch';

const notices = ['Stock runs low', 'A rack gets too warm', 'A license ends soon'];
const answerTime = 1000;

type Change = { notice: string; saved: boolean } | null;

const ChangeMark = ({ saved, showDots }: { saved: boolean; showDots: boolean }) => {
  if (saved) {
    return (
      <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
        <CheckIcon aria-hidden="true" className="size-3.5 text-success" />
        Saved
      </span>
    );
  }
  return showDots ? <Loader label="Saving" size="compact" /> : null;
};

export function Loader9() {
  const [on, setOn] = useState(notices.slice(0, 2));
  const [change, setChange] = useState<Change>(null);
  const showDots = useLoaderVisible(change !== null && !change.saved);

  useEffect(() => {
    if (change === null || change.saved) return undefined;
    const answer = window.setTimeout(() => setChange({ ...change, saved: true }), answerTime);
    return () => window.clearTimeout(answer);
  }, [change]);

  const turn = (notice: string, checked: boolean) => {
    setOn(checked ? [...on, notice] : on.filter((one) => one !== notice));
    setChange({ notice, saved: false });
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Write to me when</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {notices.map((notice) => (
          <div
            className="flex items-center gap-3 border-t px-4 py-3 text-sm first:border-t-0"
            key={notice}
          >
            <span className="flex-1">{notice}</span>
            {change?.notice === notice && <ChangeMark saved={change.saved} showDots={showDots} />}
            <Switch
              aria-label={notice}
              checked={on.includes(notice)}
              onCheckedChange={(checked) => turn(notice, checked)}
            />
          </div>
        ))}
      </FramePanel>
    </Frame>
  );
}
