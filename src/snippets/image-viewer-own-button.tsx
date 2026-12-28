import { Button } from '@/registry/default/ui/button';
import {
  ImageViewerArrows,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  useImageViewer,
} from '@/registry/default/ui/image-viewer';

const ReportButton = ({ onReport }: { onReport: (src: string) => void }) => {
  const { image } = useImageViewer();
  return (
    <Button onClick={() => image && onReport(image.src)} variant="outline">
      Report damage
    </Button>
  );
};

export const DamagePopup = ({ onReport }: { onReport: (src: string) => void }) => (
  <ImageViewerPopup>
    <ImageViewerHeader />
    <ImageViewerStage />
    <ImageViewerFooter>
      <ImageViewerArrows />
      <ImageViewerPlace />
      <ReportButton onReport={onReport} />
    </ImageViewerFooter>
  </ImageViewerPopup>
);
