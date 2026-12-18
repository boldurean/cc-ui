'use client';

import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Separator } from '@/registry/default/ui/separator';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const chapters = [
  {
    title: 'New people',
    pages: [
      {
        title: 'The first day',
        text: 'The badge and the laptop wait at the front desk from 8:00.',
      },
      { title: 'Accounts', text: 'One account opens the mail, the files and the Wi-Fi.' },
    ],
  },
  {
    title: 'Server room',
    pages: [
      {
        title: 'Get a key',
        text: 'Sign for the key at the front desk, and bring it back the same day.',
      },
      {
        title: 'Swap a disk',
        text: 'Wait for the red light, pull the disk out, and count to ten.',
      },
      {
        title: 'Power is out',
        text: 'The batteries last for twenty minutes. Call first, then shut down.',
      },
    ],
  },
];

const pages = chapters.flatMap((chapter) => chapter.pages);
const isPage = (value: string) => pages.some(({ title }) => title === value);

export function Tree7() {
  const [title, setTitle] = useState('Swap a disk');
  const page = pages.find((one) => one.title === title);

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="flex min-h-92 flex-col p-2">
        <Tree
          aria-label="Handbook"
          canPick={isPage}
          className="min-h-58"
          defaultOpen={chapters.map((chapter) => chapter.title)}
          onValueChange={setTitle}
          value={title}
        >
          {chapters.map((chapter) => (
            <TreeItem key={chapter.title} label={chapter.title} value={chapter.title}>
              {chapter.pages.map((one) => (
                <TreeItem key={one.title} label={one.title} value={one.title} />
              ))}
            </TreeItem>
          ))}
        </Tree>
        <Separator className="my-2" />
        <div className="px-3 pt-1 pb-2 text-sm leading-6">
          <h3 className="font-semibold">{page?.title}</h3>
          <p>{page?.text}</p>
        </div>
      </CardPanel>
    </Card>
  );
}
