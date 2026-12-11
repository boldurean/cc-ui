import type { ReactNode } from 'react';
import { AnchoredToastProvider, ToastProvider } from '@/registry/default/ui/toast';

type ProvidersProps = { children: ReactNode };

export const Providers = ({ children }: ProvidersProps) => (
  <ToastProvider>
    <AnchoredToastProvider>{children}</AnchoredToastProvider>
  </ToastProvider>
);
