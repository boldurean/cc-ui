export const showInMenu = (link: Element | null) => {
  const box = link?.closest('[data-slot=scroll-area-viewport]');
  if (!link || !box) return;
  const row = link.getBoundingClientRect();
  const view = box.getBoundingClientRect();
  if (row.top >= view.top && row.bottom <= view.bottom) return;
  box.scrollTop += row.top - view.top - box.clientHeight / 2;
};

export const currentPageScript = `(${showInMenu.toString()})(document.querySelector('[data-slot=sidebar] [aria-current=page]'))`;
