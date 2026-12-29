export const asleep = 'html:not([data-alive]), [data-box]:not([data-awake])';

export const holdPressScript = `addEventListener('click', (event) => {
  const { isTrusted, target } = event;
  if (!isTrusted || !target.closest('${asleep}') || target.closest('a[href]')) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true)`;
