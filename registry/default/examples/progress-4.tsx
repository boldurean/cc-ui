import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@/registry/default/ui/progress';

export function Progress4() {
  return (
    <Progress className="max-w-82 gap-2.5" locale="en" value={40}>
      <div className="flex items-center justify-between gap-2">
        <ProgressLabel>Uploading the price list</ProgressLabel>
        <ProgressValue className="text-muted-foreground" />
      </div>
      <ProgressTrack className="h-2">
        <ProgressIndicator className="rounded-full" />
      </ProgressTrack>
    </Progress>
  );
}
