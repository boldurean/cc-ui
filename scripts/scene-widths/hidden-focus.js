// Runs inside the browser, on a page with examples. Puts the focus on every control in them, one after
// the other, and finds the ones where people could not see it: no sign at all, a ring that a box
// around the control cuts off, or one that lies under its neighbor.
// The browser gets this one function as text, so everything it needs stands inside it.
export const hiddenFocus = (selector = '[data-slot=preview]') => {
  const slack = 0.6;
  const focusable =
    'a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex], [contenteditable=true]';
  // With tabindex -1 only a script gets there, unless the arrow keys lead to it.
  const byArrows = '[role=treeitem], [role=tab], [role=radio], [role=option], [role^=menuitem]';
  const signs = [
    'boxShadow',
    'outlineStyle',
    'outlineWidth',
    'outlineColor',
    'backgroundColor',
  ].concat(['borderTopColor', 'borderTopWidth', 'textDecorationLine', 'color', 'opacity']);
  const parts = ['', '::before', '::after'];

  const styleOf = (element, part = '') =>
    element.ownerDocument.defaultView.getComputedStyle(element, part || null);
  const above = (element) => (element ? [element, ...above(element.parentElement)] : []);
  const nameOf = (element) =>
    (
      element.getAttribute('aria-label') ||
      element.textContent ||
      element.value ||
      element.placeholder ||
      element.dataset.slot ||
      element.tagName
    )
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 32);

  // Where a sign of focus may stand: the control, what is in it, and the few boxes right around it.
  const around = (control) => [
    ...above(control).slice(0, 5),
    ...[...control.querySelectorAll('*')].slice(0, 24),
    ...[control.previousElementSibling, control.nextElementSibling].filter(Boolean),
  ];
  const lookOf = (element, part) => {
    const style = styleOf(element, part);
    return part !== '' && style.content === 'none' ? undefined : signs.map((sign) => style[sign]);
  };
  const looks = (elements) =>
    elements.flatMap((element) =>
      parts.map((part) => ({ element, part, look: lookOf(element, part) }))
    );

  // How far a ring reaches out of its box, in px. A soft shadow is no ring, and an inset one stays in.
  const reachOf = (element, part) => {
    const { boxShadow, outlineOffset, outlineStyle, outlineWidth } = styleOf(element, part);
    const outline =
      outlineStyle === 'none'
        ? 0
        : Number.parseFloat(outlineWidth) + Number.parseFloat(outlineOffset);
    const rings = boxShadow
      .split(/,(?![^(]*\))/)
      .filter((shadow) => !shadow.includes('inset') && !/rgba\(0, 0, 0, 0\)/.test(shadow))
      .map((shadow) => (shadow.match(/-?[\d.]+px/g) ?? []).map(Number.parseFloat))
      .filter(([x, y, blur]) => x === 0 && y === 0 && blur === 0)
      .map(([, , , spread = 0]) => spread);
    return Math.max(0, outline, ...rings);
  };

  // The boxes that cut off what sticks out of them, up to the page.
  const clippers = (element) => {
    const { position } = styleOf(element);
    if (position === 'fixed') return [];
    return above(element.parentElement).filter((box) => {
      const { clipPath, contain, overflowX, overflowY } = styleOf(box);
      const isRoot = box === box.ownerDocument.documentElement || box === box.ownerDocument.body;
      const clips = overflowX !== 'visible' || overflowY !== 'visible';
      return !isRoot && (clips || clipPath !== 'none' || contain.includes('paint'));
    });
  };

  // Some boxes cut a few px outside their edge, so a ring at the edge stays whole.
  const spareOf = (box) => {
    const { clipPath, overflowClipMargin, overflowX } = styleOf(box);
    const [, inset = '0'] = clipPath.match(/^inset\((-?[\d.]+)px\)$/) ?? [];
    if (overflowX === 'clip') return Number.parseFloat(overflowClipMargin) || 0;
    return overflowX === 'visible' ? -Number.parseFloat(inset) : 0;
  };

  const cutOf = (element, reach) => {
    const ring = element.getBoundingClientRect();
    return clippers(element).flatMap((box) => {
      const { borderBottomWidth, borderLeftWidth, borderRightWidth, borderTopWidth } = styleOf(box);
      const outer = box.getBoundingClientRect();
      const spare = spareOf(box);
      const edge = {
        bottom: outer.bottom - Number.parseFloat(borderBottomWidth) + spare,
        left: outer.left + Number.parseFloat(borderLeftWidth) - spare,
        right: outer.right - Number.parseFloat(borderRightWidth) + spare,
        top: outer.top + Number.parseFloat(borderTopWidth) - spare,
      };
      // Scrolled out of view, all of it or a part: that is what a scrolling box is for.
      const isAway =
        ring.bottom <= edge.top ||
        ring.top >= edge.bottom ||
        ring.right <= edge.left ||
        ring.left >= edge.right;
      if (isAway) return [];
      const missing = {
        bottom: ring.bottom + reach - edge.bottom,
        left: edge.left - (ring.left - reach),
        right: ring.right + reach - edge.right,
        top: edge.top - (ring.top - reach),
      };
      const sides = Object.entries(missing).filter(([, size]) => size > slack);
      return sides.length === 0
        ? []
        : [
            `${sides.map(([side, size]) => `${side} ${size.toFixed(1)}`).join(', ')} by ${box.dataset.slot ?? box.tagName.toLowerCase()}`,
          ];
    });
  };

  // Which of two boxes is painted on top, by the first layer on the way down from their common box.
  const layerOf = (element, common) => {
    const path = above(element);
    const wayDown = path.slice(0, path.indexOf(common)).toReversed();
    const isLayer = (box) =>
      styleOf(box).position !== 'static' || styleOf(box).isolation === 'isolate';
    const layer = wayDown.find(isLayer);
    const zIndex = layer ? styleOf(layer).zIndex : 'auto';
    const rank = zIndex === 'auto' ? 0 : Number(zIndex);
    return { branch: wayDown.at(0), rank: layer ? rank + 0.5 : 0 };
  };
  const isOver = (other, element) => {
    const common = above(element).find((box) => box.contains(other));
    if (common === element || common === other) return false;
    const [top, own] = [layerOf(other, common), layerOf(element, common)];
    if (top.rank !== own.rank) return top.rank > own.rank;
    return Boolean(
      own.branch.compareDocumentPosition(top.branch) & Node.DOCUMENT_POSITION_FOLLOWING
    );
  };
  const isSolid = (element) =>
    !/rgba\(.*, 0(\.\d+)?\)|transparent|\/ 0/.test(styleOf(element).backgroundColor);

  // On a touch screen a small button answers in a wider zone than it paints. Only the paint covers.
  const holds = (element, x, y) => {
    const { bottom, left, right, top } = element.getBoundingClientRect();
    return x >= left && x <= right && y >= top && y <= bottom;
  };

  const coveredBy = (element, reach) => {
    const { bottom, left, right, top } = element.getBoundingClientRect();
    // Half a px inside the outer edge of the ring, so a neighbor that covers only a part counts too.
    const [x, y, out] = [(left + right) / 2, (top + bottom) / 2, Math.max(reach - 0.5, 0.5)];
    const spots = {
      bottom: [x, bottom + out],
      left: [left - out, y],
      right: [right + out, y],
      top: [x, top - out],
    };
    return Object.entries(spots).flatMap(([side, [atX, atY]]) => {
      const other = element.ownerDocument
        .elementsFromPoint(atX, atY)
        .find((there) => holds(there, atX, atY));
      const isFree = !other || other.contains(element) || element.contains(other);
      return !isFree && isSolid(other) && isOver(other, element)
        ? [`${side} under ${other.dataset.slot ?? other.tagName.toLowerCase()}`]
        : [];
    });
  };

  const isSeen = (element) => {
    const { height, width } = element.getBoundingClientRect();
    return width > 1 && height > 1 && element.checkVisibility({ visibilityProperty: true });
  };

  const answerFor = (control, root) => {
    const near = around(control);
    control.ownerDocument.activeElement?.blur();
    const before = looks(near);
    control.focus({ focusVisible: true });
    const landed = control.ownerDocument.activeElement;
    // A tree or a toolbar hands the focus on to one of its parts, which has its own turn.
    if (landed !== control) return [];
    const changed = looks(near).filter(({ look }, index) => {
      const old = before.at(index).look;
      return look !== undefined && JSON.stringify(look) !== JSON.stringify(old);
    });
    const cut = changed.flatMap(({ element, part }) => {
      const reach = reachOf(element, part);
      return reach > 0 && root.contains(element) ? cutOf(element, reach) : [];
    });
    const covered = changed.flatMap(({ element, part }) => {
      const reach = reachOf(element, part);
      return reach > 0 && root.contains(element) ? coveredBy(element, reach) : [];
    });
    const slot = control.dataset.slot ?? control.tagName.toLowerCase();
    if (changed.length === 0) return [{ fault: 'no sign', name: nameOf(control), slot }];
    if (cut.length > 0) return [{ fault: `cut ${cut.at(0)}`, name: nameOf(control), slot }];
    return covered.length > 0 ? [{ fault: covered.join(', '), name: nameOf(control), slot }] : [];
  };

  const still = document.createElement('style');
  still.textContent =
    '*, *::before, *::after { transition: none !important; animation: none !important }';
  document.head.append(still);
  const roots = [...document.querySelectorAll(selector)];
  const answers = roots.map((root) => {
    const controls = [...root.querySelectorAll(focusable)].filter(
      (control) =>
        isSeen(control) &&
        !control.disabled &&
        control.closest('[inert]') === null &&
        (control.tabIndex >= 0 || control.matches(byArrows))
    );
    // There and back, because on the way back a control can end up under a header that stays in place.
    const answersOf = (list) => list.flatMap((control) => answerFor(control, root));
    const there = answersOf(controls);
    const isNew = ({ fault, name }) =>
      !there.some((known) => known.fault === fault && known.name === name);
    return {
      count: controls.length,
      faults: [...there, ...answersOf(controls.toReversed()).filter(isNew)],
      scene:
        root.closest('article[id]')?.id ?? root.closest('[data-example]')?.dataset.example ?? '',
    };
  });
  document.activeElement?.blur();
  still.remove();

  return {
    count: answers.reduce((sum, { count }) => sum + count, 0),
    faults: answers.flatMap(({ faults, scene }) => faults.map((fault) => ({ scene, ...fault }))),
  };
};
