import type React from 'react';
import { Loader } from '@/registry/default/ui/loader';

type SpinnerProps = Omit<React.ComponentProps<typeof Loader>, 'size' | 'label'> & {
  'aria-label'?: string;
};

// One loading indicator for the whole library (owner, 10 December 2026): Spinner draws the
// compact Paper Loader. It takes the text color of its place, and its aria-label becomes the
// loader's spoken label.
export function Spinner({
  'aria-label': label = 'Loading',
  ...props
}: SpinnerProps): React.ReactElement {
  return <Loader size="compact" label={label} {...props} />;
}
