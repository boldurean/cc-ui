import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy link' };

export const CopyLink = ({ link }: { link: string }) => {
  const { copy, state } = useCopy();

  return <Button onClick={() => copy(link)}>{words[state]}</Button>;
};
