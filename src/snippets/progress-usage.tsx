import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';

type ExportProgressProps = { done: number; total: number };

export const ExportProgress = ({ done, total }: ExportProgressProps) => (
  <Progress value={done} max={total}>
    <div className="flex items-center justify-between gap-2">
      <ProgressLabel>Exporting orders</ProgressLabel>
      <ProgressValue />
    </div>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
);
