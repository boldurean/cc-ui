import { Badge } from '@/registry/default/ui/badge';

export function BadgeVariants() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge>New</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">Network</Badge>
        <Badge variant="success">In stock</Badge>
        <Badge variant="warning">Low stock</Badge>
        <Badge variant="error">Overdue</Badge>
        <Badge variant="info">Updated</Badge>
        <Badge variant="destructive">Down</Badge>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="cobalt">Cobalt</Badge>
        <Badge variant="azure">Azure</Badge>
        <Badge variant="iris">Iris</Badge>
        <Badge variant="jade">Jade</Badge>
        <Badge variant="ember">Ember</Badge>
        <Badge variant="citron">Citron</Badge>
      </div>
    </div>
  );
}
