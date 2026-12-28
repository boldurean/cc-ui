import { isValidElement, type ReactNode } from 'react';

type ElementProps = { children?: ReactNode; dangerouslySetInnerHTML?: { __html: string } };

export const nodeText = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join('');
  if (isValidElement<ElementProps>(node)) {
    const { children, dangerouslySetInnerHTML: html } = node.props;
    return html === undefined ? nodeText(children) : Object.values(html).join('');
  }
  return '';
};
