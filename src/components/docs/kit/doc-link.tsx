import { Link } from '@tanstack/react-router';
import type { ComponentProps } from 'react';
import { linkClassName } from '@/components/docs/kit/sections';
import { cn } from 'cn';

export const DocLink = ({ href = '', className, children, ...props }: ComponentProps<'a'>) => {
  const [path, hash] = href.split('#');
  if (!path?.startsWith('/docs'))
    return (
      <a href={href} className={cn(linkClassName, className)} {...props}>
        {children}
      </a>
    );

  return (
    <Link
      to="/docs/$"
      params={{ _splat: path.replace(/^\/docs\/?/, '') }}
      hash={hash}
      className={cn(linkClassName, className)}
      {...props}
    >
      {children}
    </Link>
  );
};
