import type { SyntheticEvent } from 'react';

export const sceneClass =
  '**:data-[slot=preview]:flex **:data-[slot=preview]:w-full **:data-[slot=preview]:justify-center';

export const holdStill = ({ currentTarget: panel }: SyntheticEvent<HTMLElement>) => {
  const scene = panel.firstElementChild;
  if (!scene || panel.style.minHeight !== '') return;

  const { top } = panel.getBoundingClientRect();
  const offset = scene.getBoundingClientRect().top - top - panel.clientTop;
  Object.assign(panel.style, {
    minHeight: `${panel.offsetHeight}px`,
    paddingTop: `${offset}px`,
    alignItems: 'flex-start',
  });
};
