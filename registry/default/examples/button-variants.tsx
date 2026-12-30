import { Button } from '@/registry/default/ui/button';

export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>New order</Button>
      <Button variant="secondary">Filter</Button>
      <Button variant="outline">Export</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive-outline">Delete</Button>
      <Button variant="destructive">Delete 3 orders</Button>
      <Button variant="link">Read the guide</Button>
    </div>
  );
}
