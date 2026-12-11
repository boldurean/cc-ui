import { TriangleAlertIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export const LowStock = () => (
  <Alert variant="warning">
    <TriangleAlertIcon />
    <AlertTitle>Only 3 parts left</AlertTitle>
    <AlertDescription>Order today to ship them this week.</AlertDescription>
  </Alert>
);
