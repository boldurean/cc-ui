import { type Reading, readCode } from '@/components/docs/check/read-code';

// Reads pasted code away from the page, so even a very strange file never makes the page wait. It
// answers with what it found and never runs a line of it.
export type Question = { id: number; code: string; components: readonly string[] };

// Thousands of elements inside each other are no screen, and run out of room on the way down.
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
