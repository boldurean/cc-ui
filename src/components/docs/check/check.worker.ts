import { type Reading, readCode } from '@/components/docs/check/read-code';

export type Question = { id: number; code: string; components: readonly string[] };

const read = ({ code, components }: Question): Reading => {
  try {
    return readCode(code, components);
  } catch {
    return { kind: 'unreadable', line: 1 };
  }
};

self.onmessage = ({ data }: MessageEvent<Question>) => {
  self.postMessage({ id: data.id, reading: read(data) });
};
