type Menu = Element & { shownPage?: string | null };

export const showInMenu = (link: Element | null) => {
  const box = link?.closest<Menu>('[data-slot=scroll-area-viewport]');
  const page = link?.getAttribute('href');
  if (!link || !box || box.shownPage === page) return;
  box.shownPage = page;
  const row = link.getBoundingClientRect();
  const view = box.getBoundingClientRect();
  if (row.top >= view.top && row.bottom <= view.bottom) return;
  box.scrollTop += row.top - view.top - box.clientHeight / 2;
};

export const currentPageScript = `(${showInMenu.toString()})(document.querySelector('[data-slot=sidebar] [aria-current=page]'))`;
