export const brokenScenes = () => {
  const slack = 2;
  const surfaces = ['card', 'card-frame', 'frame', 'frame-panel', 'alert', 'resizable-panel']
    .map((slot) => `[data-slot=${slot}]`)
    .concat('[data-slot$=popup]')
    .join();
  const unseen = '[hidden], [aria-hidden=true]';

  const styleOf = (element) => element.ownerDocument.defaultView.getComputedStyle(element);
  const upTo = (element, root) =>
    element && element !== root.parentElement
      ? [element, ...upTo(element.parentElement, root)]
      : [];

  const clips = (element) => /hidden|clip|auto|scroll/.test(styleOf(element).overflowX);
  const scrolls = (element) =>
    /auto|scroll/.test(styleOf(element).overflowX) || element.matches('[data-slot$=viewport]');
  const shortens = (element) => {
    const { textOverflow, webkitLineClamp } = styleOf(element);
    return textOverflow === 'ellipsis' || webkitLineClamp !== 'none';
  };
  const isSpeck = (element) => element.offsetWidth <= 1 && element.offsetHeight <= 1;
  const isSeen = (element, around) =>
    !element.closest(unseen) &&
    styleOf(element).visibility !== 'hidden' &&
    around.every((one) => styleOf(one).opacity !== '0' && !isSpeck(one));

  const textNodes = (root) => {
    const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const next = () => (walker.nextNode() ? [walker.currentNode, ...next()] : []);
    return next().filter((node) => node.textContent.trim() !== '');
  };
  const wordsIn = (root) =>
    textNodes(root).map((node) => {
      const range = root.ownerDocument.createRange();
      range.selectNodeContents(node);
      return {
        element: node.parentElement,
        box: range.getBoundingClientRect(),
        name: node.textContent,
      };
    });
  const controlsIn = (root) =>
    [...root.querySelectorAll('button, input, textarea, [role=combobox]')]
      .filter((element) => styleOf(element).position !== 'absolute')
      .map((element) => ({
        element,
        box: element.getBoundingClientRect(),
        name:
          element.getAttribute('aria-label') ||
          element.value ||
          element.textContent ||
          (element.dataset.slot ?? element.tagName.toLowerCase()),
      }));

  const sticksOut = (box, edge) => box.right > edge.right + slack || box.left < edge.left - slack;

  const faultOf = ({ element, box }, root, stage) => {
    const around = upTo(element, root);
    if (box.width < 3 || box.height < 4 || !isSeen(element, around)) return undefined;
    if (around.some(scrolls) || around.some(shortens)) return undefined;
    const clipper = around.find((one) => one !== element && clips(one));
    if (clipper && sticksOut(box, clipper.getBoundingClientRect())) return 'is cut off';
    const surface = element.parentElement?.closest(surfaces);
    const edge = surface && root.contains(surface) ? surface.getBoundingClientRect() : stage;
    return sticksOut(box, edge) ? 'sticks out of its card' : undefined;
  };

  const reachesPast = (box, edge) =>
    Math.max(
      edge.left - box.left,
      box.right - edge.right,
      edge.top - box.top,
      box.bottom - edge.bottom
    ) > 0.5;
  const cutAvatarsIn = (root) =>
    [...root.querySelectorAll('[data-slot=avatar]')]
      .filter((avatar) => {
        const around = upTo(avatar.parentElement, root);
        const box = avatar.getBoundingClientRect();
        return (
          box.width > 0 &&
          !around.some(scrolls) &&
          around.some((one) => clips(one) && reachesPast(box, one.getBoundingClientRect()))
        );
      })
      .map((avatar) => `the avatar "${avatar.textContent.trim()}" is cut off`);

  const faultsIn = (root, stage) => [
    ...[...wordsIn(root), ...controlsIn(root)].flatMap((part) => {
      const fault = faultOf(part, root, stage);
      return fault ? [`"${part.name.trim().replace(/\s+/g, ' ').slice(0, 32)}" ${fault}`] : [];
    }),
    ...cutAvatarsIn(root),
  ];

  const faultsInWindow = (frame) => {
    const inside = frame.contentDocument;
    const popup = inside?.querySelector('[role=dialog], [role=alertdialog]');
    if (!popup) return ['its window did not open'];
    const scale = frame.getBoundingClientRect().width / frame.clientWidth;
    const { left } = frame.getBoundingClientRect();
    const box = popup.getBoundingClientRect();
    const onPage = { left: left + box.left * scale, right: left + box.right * scale };
    const isCut = sticksOut(onPage, frame.parentElement.getBoundingClientRect());
    return [
      ...faultsIn(popup, { left: 0, right: inside.defaultView.innerWidth }),
      ...(isCut ? ['its window is cut off at the side'] : []),
    ];
  };

  const faultsOf = (scene) => {
    const frame = scene.querySelector('iframe');
    if (frame) return faultsInWindow(frame);
    const root = scene.querySelector('[data-slot=preview]');
    return root ? faultsIn(root, root.parentElement.getBoundingClientRect()) : ['is missing'];
  };

  const { scrollWidth, clientWidth } = document.documentElement;
  const scenes = [...document.querySelectorAll('article[id]')];
  const pages = [document, ...scenes.flatMap((scene) => [...scene.querySelectorAll('iframe')])].map(
    (page) => page.contentDocument ?? page
  );
  const moves = ({ playState, effect }) =>
    playState === 'running' && Number.isFinite(effect?.getComputedTiming().endTime);

  return {
    count: scenes.length,
    isMoving: pages.some((page) => page.getAnimations?.().some(moves)),
    faults: [
      ...(scrollWidth > clientWidth + 1 ? ['the page scrolls sideways'] : []),
      ...scenes.flatMap((scene) =>
        [...new Set(faultsOf(scene))].map((fault) => `${scene.id}: ${fault}`)
      ),
    ],
  };
};
