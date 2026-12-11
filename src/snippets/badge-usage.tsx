import { Badge } from '@/registry/default/ui/badge';

export const PaymentStatus = ({ paid }: { paid: boolean }) =>
  paid ? <Badge variant="success">Paid</Badge> : <Badge variant="warning">Awaiting payment</Badge>;
