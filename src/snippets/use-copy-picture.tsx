import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';

const pictureFrom = async (src: string) => (await fetch(src)).blob();

export const CopyPicture = ({ src }: { src: string }) => {
  const { copy } = useCopy();
  const handleClick = () => copy(new ClipboardItem({ 'image/png': pictureFrom(src) }));

  return <Button onClick={handleClick}>Copy picture</Button>;
};
