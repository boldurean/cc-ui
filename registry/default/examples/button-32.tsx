import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';

export function Button32() {
  return (
    <Button variant="outline">
      Open messages
      <Badge className="-me-1" variant="outline">
        18
      </Badge>
    </Button>
  );
}
