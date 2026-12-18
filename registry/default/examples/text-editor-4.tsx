import { RichText } from '@/registry/default/ui/rich-text';

const words = (text: string, ...looks: string[]) => ({
  type: 'text',
  text,
  marks: looks.map((type) => ({ type })),
});
const item = (text: string) => ({
  type: 'listItem',
  content: [{ type: 'paragraph', content: [words(text)] }],
});

const note = {
  type: 'doc',
  content: [
    { type: 'paragraph', content: [words('Before a visit to '), words('Hall 2', 'bold')] },
    {
      type: 'bulletList',
      content: [
        item('Ask for a parking space at gate 2'),
        item('Take your card for the server room'),
        item('Call Anton Klymko when you are there'),
      ],
    },
  ],
};

export function TextEditor4() {
  return <RichText className="w-full max-w-md" content={note} />;
}
