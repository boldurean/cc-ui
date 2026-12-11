import { Separator } from '@/registry/default/ui/separator';

export const OrderSummary = () => (
  <div className="flex flex-col gap-3 text-sm">
    <p>3 parts, 2 boxes</p>
    <Separator />
    <p>Total £148.20</p>
  </div>
);
