import type { RichTextNode } from '@/registry/default/lib/rich-text';
import { RichText } from '@/registry/default/ui/rich-text';

type Comment = { id: string; text: RichTextNode };

export const Comments = ({ comments }: { comments: Comment[] }) => (
  <ul>
    {comments.map(({ id, text }) => (
      <li key={id}>
        <RichText content={text} />
      </li>
    ))}
  </ul>
);
