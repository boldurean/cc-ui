import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Loader, useLoaderVisible } from '@/registry/default/ui/loader';

const requests = [
  { id: 'fast', label: 'Fast request · 150 ms', duration: 150 },
  { id: 'slow', label: 'Slow request · 1.5 s', duration: 1500 },
];

const wait = (duration: number) => new Promise((resolve) => window.setTimeout(resolve, duration));

export const LoaderTiming = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('Nothing loaded yet');
  const loaderVisible = useLoaderVisible(loading);

  const run = async (label: string, duration: number) => {
    setLoading(true);
    await wait(duration);
    setLoading(false);
    setResult(`${label} done`);
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {requests.map(({ id, label, duration }) => (
          <Button
            key={id}
            variant="outline"
            disabled={loading}
            onClick={() => run(label, duration)}
          >
            {label}
          </Button>
        ))}
      </div>
      <div
        aria-busy={loading}
        className="flex h-28 items-center justify-center rounded-xl border border-black/10 bg-white text-sm"
      >
        {loaderVisible ? <Loader label="Loading" showLabel /> : <span>{result}</span>}
      </div>
    </div>
  );
};
