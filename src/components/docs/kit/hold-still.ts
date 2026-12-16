import type { SyntheticEvent } from 'react';

// A scene sets its own width, so its preview fills the panel and the scene stands in the middle.
export const sceneClass =
  '**:data-[slot=preview]:flex **:data-[slot=preview]:w-full **:data-[slot=preview]:justify-center';

// A scene may lose a row or a whole part when people use it. From the first press on, the panel
// keeps its height and the scene its place, so neither the page below nor the scene itself jumps.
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
