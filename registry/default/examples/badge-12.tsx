import { Badge } from '@/registry/default/ui/badge';

export function Badge12() {
  return (
    <Badge
      render={({ children, ...props }) => (
        <a {...props} href="/">
          {children}
        </a>
      )}
    >
      Badge
    </Badge>
  );
}
