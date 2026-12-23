import { focusDisabled } from '@tanstack/charts/focus/disabled';

/** The charts of the Do and Don't panels only show a rule, so nothing in them can be focused. */
export const still = { focus: focusDisabled, keyboard: false } as const;
