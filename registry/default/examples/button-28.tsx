import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';

export function Button28() {
  return (
    <Button className="rounded-full ps-1">
      <Avatar aria-hidden="true" className="text-[.625rem] [--avatar-size:--spacing(6)]">
        <AvatarFallback className="bg-background text-foreground">TC</AvatarFallback>
      </Avatar>
      Assign to Tim
    </Button>
  );
}
