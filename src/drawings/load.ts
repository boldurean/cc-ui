import type { ComponentType } from 'react';
import { once } from '@/lib/once';

// A page's drawing is inline SVG, so it takes the theme's colors and our fonts, and follows the theme
// switch at once. Each page loads only its own.
type DrawingModule = { Hero: ComponentType; Compact: ComponentType };
const drawingModules = import.meta.glob<DrawingModule>('/src/drawings/pages/*.tsx');

/** Loads the drawing before the page shows, so it never pops in on a click. */
export const preloadDrawing = once((slug) =>
  Promise.resolve(drawingModules[`/src/drawings/pages/${slug}.tsx`]?.())
);
