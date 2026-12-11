import { Spinner } from '@/registry/default/ui/spinner';

export const OrdersLoading = () => (
  <div className="flex justify-center p-6 text-muted-foreground">
    <Spinner aria-label="Loading orders" />
  </div>
);
