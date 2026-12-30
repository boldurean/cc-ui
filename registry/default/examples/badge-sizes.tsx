import { Badge } from '@/registry/default/ui/badge';

export function BadgeSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge size="sm" variant="success">
        In stock
      </Badge>
      <Badge variant="success">In stock</Badge>
      <Badge size="lg" variant="success">
        In stock
      </Badge>
    </div>
  );
}
