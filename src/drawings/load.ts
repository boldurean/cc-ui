import type { ComponentType } from 'react';
import { once } from '@/lib/once';

type DrawingModule = { Hero: ComponentType; Compact: ComponentType };
const drawingModules = import.meta.glob<DrawingModule>('/src/drawings/pages/*.tsx');

export const preloadDrawing = once((slug) =>
  Promise.resolve(drawingModules[`/src/drawings/pages/${slug}.tsx`]?.())
);
