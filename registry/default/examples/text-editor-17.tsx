'use client';

import { Button } from '@/registry/default/ui/button';
import {
  TextEditor,
  TextEditorFooter,
  TextEditorKind,
  TextEditorLine,
  TextEditorLink,
  TextEditorTool,
  TextEditorTools,
  TextEditorWords,
  useTextEditor,
} from '@/registry/default/ui/text-editor';

const words = (text: string, look?: string) => ({
  type: 'text',
  text,
  marks: look === undefined ? [] : [{ type: look }],
});
const line = (...content: ReturnType<typeof words>[]) => ({ type: 'paragraph', content });

const report = {
  type: 'doc',
  content: [
    line(
      words('The backup of '),
      words('SR-440', 'code'),
      words(' stopped at 02:14. This is the last thing it said:')
    ),
    {
      type: 'codeBlock',
      content: [words('02:14:07  disk 91% full\n02:14:07  backup stopped, 12 GB missing')],
    },
    line(
      words('I deleted the backups from '),
      words('last spring', 'bold'),
      words('. Tonight it should go through.')
    ),
  ],
};

export function TextEditor17() {
  const text = useTextEditor({ label: 'Report', content: report });
  const { editor } = text;

  return (
    <TextEditor className="max-w-2xl" state={text}>
      <TextEditorTools>
        <TextEditorKind className="@max-sm:hidden" />
        <TextEditorLine className="@max-sm:hidden" />
        <TextEditorTool tool="bold" />
        <TextEditorTool tool="italic" />
        <TextEditorTool tool="code" />
        <TextEditorLine />
        <TextEditorTool tool="list" />
        <TextEditorTool tool="quote" />
        <TextEditorLink />
      </TextEditorTools>
      <TextEditorWords />
      <TextEditorFooter className="ps-1">
        <Button onClick={() => editor?.chain().focus().toggleCodeBlock().run()} variant="ghost">
          Paste a log
        </Button>
        <Button className="ms-auto">Save report</Button>
      </TextEditorFooter>
    </TextEditor>
  );
}
