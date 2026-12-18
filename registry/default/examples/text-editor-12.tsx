'use client';

import { useState } from 'react';
import type { RichTextNode } from '@/registry/default/lib/rich-text';
import { Button } from '@/registry/default/ui/button';
import { FramePanel } from '@/registry/default/ui/frame';
import { RichText } from '@/registry/default/ui/rich-text';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorKind,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const line = (text: string) => ({ type: 'paragraph', content: [{ type: 'text', text }] });

const news: RichTextNode = {
  type: 'doc',
  content: [
    {
      type: 'heading',
      attrs: { level: 2 },
      content: [{ type: 'text', text: 'New laptops are here' }],
    },
    line('Come to the service desk in Dublin on Friday and bring your old one.'),
    {
      type: 'bulletList',
      content: [
        { type: 'listItem', content: [line('9:00 to 12:00 for floor 1')] },
        { type: 'listItem', content: [line('13:00 to 16:00 for floor 2')] },
      ],
    },
  ],
};

export function TextEditor12() {
  const [written, setWritten] = useState(news);
  const text = useTextEditor({
    label: 'News',
    content: news,
    onUpdate: ({ editor }) => setWritten(editor.getJSON()),
  });

  return (
    <TextEditor className="max-w-md" state={text}>
      <Tabs className="gap-0" defaultValue="write">
        <div className="flex items-center justify-between gap-2 p-1 pb-2">
          <TabsList size="sm">
            <TabsTab value="write">Write</TabsTab>
            <TabsTab value="look">Look at it</TabsTab>
          </TabsList>
          <TabsPanel className="flex-none" value="write">
            <TextEditorTools className="min-h-0 p-0">
              <TextEditorKind className="@max-sm:hidden" />
              <TextEditorTool tool="bold" />
              <TextEditorTool tool="list" />
              <TextEditorLink />
            </TextEditorTools>
          </TabsPanel>
        </div>
        <TabsPanel keepMounted value="write">
          <TextEditorWords className="[--words-height:--spacing(42)]" />
        </TabsPanel>
        <TabsPanel value="look">
          <FramePanel className="min-h-42 px-6 py-5">
            <RichText content={written} />
          </FramePanel>
        </TabsPanel>
      </Tabs>
      <TextEditorFooter className="justify-end">
        <Button>Publish</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
