import type React from 'react';
import { Loader } from '@/registry/default/ui/loader';

type SpinnerProps = Omit<React.ComponentProps<typeof Loader>, 'size' | 'label'> & {
  'aria-label'?: string;
};

export function Spinner({
  'aria-label': label = 'Loading',
  ...props
}: SpinnerProps): React.ReactElement {
  return <Loader size="compact" label={label} {...props} />;
}
