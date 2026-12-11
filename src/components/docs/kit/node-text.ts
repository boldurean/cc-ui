import { isValidElement, type ReactNode } from 'react';

// The plain text of a React tree, such as a code block that the highlighter split into spans, so
// the copy button copies exactly what people see.
export const nodeText = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children);
  return '';
};
