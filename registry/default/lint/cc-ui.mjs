// The guidelines of CC UI as lint rules, for ESLint and Oxlint. They look at how the components are
// used, not at their classes. Each message says what to do instead, so a person or a coding agent
// can fix it without opening the docs. Setup: https://cc-ui.dev/docs/lint

// --- Reading the code ---------------------------------------------------------------------------

const isNode = (value) => typeof value?.type === 'string';

const childrenOf = (node) =>
  Object.entries(node)
    .filter(([key]) => key !== 'parent')
    .flatMap(([, value]) => value)
    .filter(isNode);

// Every node below this one. `enter` says whether to look inside a node.
const below = (node, enter = () => true) =>
  childrenOf(node).flatMap((child) => [child, ...(enter(child) ? below(child, enter) : [])]);

const isElement = ({ type }) => type === 'JSXElement';
const tagOf = ({ openingElement }) =>
  openingElement.name.type === 'JSXIdentifier' ? openingElement.name.name : undefined;

const attributesOf = ({ openingElement }) =>
  openingElement.attributes.filter(({ type }) => type === 'JSXAttribute');
const attributeOf = (element, name) =>
  attributesOf(element).find((attribute) => attribute.name.name === name);
const hasAny = (element, names) => names.some((name) => attributeOf(element, name) !== undefined);

// With {...props} on an element nobody can tell from here what it gets.
const hasSpread = ({ openingElement }) =>
  openingElement.attributes.some(({ type }) => type === 'JSXSpreadAttribute');

// The text of an attribute, or undefined when it is worked out while the app runs.
const textOfAttribute = (attribute) => {
  const value = attribute?.value;
  const literal = value?.type === 'JSXExpressionContainer' ? value.expression : value;
  return typeof literal?.value === 'string' ? literal.value : undefined;
};

// on and on={true} switch a part on. on={isOn} may or may not.
const isOn = (attribute) =>
  attribute !== undefined &&
  (attribute.value === null || attribute.value?.expression?.value === true);

// The words inside an element, or undefined when a part of them comes from a variable.
const wordsOf = (element) => {
  const parts = element.children.map((child) => {
    if (child.type === 'JSXText') return child.value;
    if (child.type === 'JSXExpressionContainer')
      return child.expression.type === 'JSXEmptyExpression' ? '' : child.expression.value;
    return isElement(child) ? wordsOf(child) : undefined;
  });
  return parts.every((part) => typeof part === 'string')
    ? parts.join(' ').replaceAll(/\s+/g, ' ').trim()
    : undefined;
};

const ancestorsOf = (node) =>
  isNode(node.parent) ? [node.parent, ...ancestorsOf(node.parent)] : [];

// A button in render={<Button />} gets its name and its words from the element around it, which may
// stand in a render of its own. This is the element with all of those around it.
const withHosts = (element) => {
  const [container, attribute, , host] = ancestorsOf(element);
  const isRendered =
    container?.type === 'JSXExpressionContainer' &&
    attribute?.type === 'JSXAttribute' &&
    attribute.name.name === 'render';
  return isRendered && isElement(host) ? [element, ...withHosts(host)] : [element];
};

// --- Our components -----------------------------------------------------------------------------

// Components count as ours when they come from a file of the ui folder, under any local name. In a
// monorepo that is ui/components. shadcn/ui gives its parts the same names, apart from the popups.
const fromUi = /(?:^|\/)ui\/(?:components\/)?[a-z-]+(?:\.[jt]sx?)?$/;

const importsOf = ({ source, specifiers }) =>
  fromUi.test(source.value)
    ? specifiers
        .filter(({ type }) => type === 'ImportSpecifier')
        .map(({ imported, local }) => [local.name, imported.name ?? imported.value])
    : [];

const popupsOf = (names) => names.flatMap((name) => [`${name}Popup`, `${name}Content`]);
const overlays = popupsOf(['Dialog', 'AlertDialog', 'Sheet', 'Drawer']);
// Only one step of a stepper is open at a time, so each has a main button of its own.
const surfaces = [
  ...overlays,
  ...popupsOf(['Popover']),
  'Card',
  'Frame',
  'Alert',
  'Empty',
  'StepperPanel',
];
const fields = ['Input', 'Textarea', 'InputGroupInput', 'InputGroupTextarea'];
const labels = ['Field', 'Label', 'FieldLabel', 'FormItem'];
const names = ['aria-label', 'aria-labelledby'];

// Reads the imports of a file first and hands each rule the real name of every element.
const ruleOf = ({ page, about, message, check }) => ({
  meta: {
    type: 'suggestion',
    docs: { description: about, url: `https://cc-ui.dev/docs/${page}` },
    messages: { advice: `${message} https://cc-ui.dev/docs/${page}` },
    schema: [],
  },
  create: (context) => {
    const imports = new Map();
    const nameOf = (element) => imports.get(tagOf(element));

    return {
      ImportDeclaration: (node) => {
        importsOf(node).forEach(([local, name]) => imports.set(local, name));
      },
      JSXElement: (element) => {
        check({ element, name: nameOf(element), nameOf }).forEach(({ node, data }) =>
          context.report({ node: node.openingElement ?? node, messageId: 'advice', data })
        );
      },
    };
  },
});

const found = (node, data = {}) => [{ node, data }];
const nothing = [];

// --- The rules ----------------------------------------------------------------------------------

const isFilled = (element) => {
  if (hasSpread(element)) return false;
  const variant = attributeOf(element, 'variant');
  return variant === undefined || ['default', 'destructive'].includes(textOfAttribute(variant));
};

// What stands behind a condition may never show together with the rest, so it does not count.
const maybe = new Set([
  'ConditionalExpression',
  'LogicalExpression',
  'ArrowFunctionExpression',
  'FunctionExpression',
]);

const oneMainButton = ruleOf({
  page: 'button',
  about: 'One filled button in a card, a dialog or another surface',
  message:
    'This is filled button number {{count}} in the same {{surface}}, so people can\'t see which one matters. Keep the main action filled and give this one variant="outline" or "ghost".',
  check: ({ element, name, nameOf }) => {
    if (!surfaces.includes(name)) return nothing;
    const opensSurface = (node) => isElement(node) && surfaces.includes(nameOf(node));
    const buttons = below(element, (node) => !maybe.has(node.type) && !opensSurface(node))
      .filter(isElement)
      .filter((node) => nameOf(node) === 'Button' && isFilled(node));
    return buttons
      .slice(1)
      .map((node, index) => ({ node, data: { count: index + 2, surface: name } }));
  },
});

const isOwnComponent = (element, nameOf) =>
  /^[A-Z]/.test(tagOf(element) ?? 'X') && nameOf(element) === undefined;

const overlayTitle = ruleOf({
  page: 'dialog',
  about: 'A title in every dialog, sheet and drawer',
  message:
    'This {{name}} has no title, so a screen reader opens it without saying what it is. Put a {{title}} inside. If nobody should see it, give it className="sr-only".',
  check: ({ element, name, nameOf }) => {
    if (!overlays.includes(name) || hasSpread(element) || hasAny(element, names)) return nothing;
    const inside = below(element).filter(isElement);
    const title = name.replace(/Popup$|Content$/, 'Title');
    // A component of the app may bring the title along. Nobody can tell from here.
    const isSettled = inside.some((node) => nameOf(node) === title || isOwnComponent(node, nameOf));
    const passesOn = below(element).some(
      ({ type, expression }) =>
        type === 'JSXExpressionContainer' && expression.type === 'Identifier'
    );
    return isSettled || passesOn ? nothing : found(element, { name, title });
  },
});

// The elements a button hands its looks to, as in render={<a href="/orders" />}. A function or a
// variable there may bring a name along, so those count as unsure.
const renderedBy = (element) => {
  const render = attributeOf(element, 'render');
  const elements = render === undefined ? [] : below(render).filter(isElement);
  return { elements, isUnsure: render !== undefined && elements.length === 0 };
};

const iconButtonName = ruleOf({
  page: 'button',
  about: 'A name for every button that shows only an icon',
  message:
    'This button shows only an icon, so a screen reader can\'t name it. Add an aria-label that says what it does, such as aria-label="Delete the order".',
  check: ({ element, name }) => {
    const size = textOfAttribute(attributeOf(element, 'size'));
    if (name !== 'Button' || !size?.startsWith('icon')) return nothing;
    const hosts = withHosts(element);
    const { elements, isUnsure } = renderedBy(element);
    const isSilent = (node) =>
      !hasSpread(node) && !hasAny(node, [...names, 'aria-hidden']) && wordsOf(node) === '';
    // Without an icon it is a template that gets its content and its name somewhere else.
    const hasIcon = hosts.some((node) => node.children.some(isElement));
    return hasIcon && !isUnsure && [...hosts, ...elements].every(isSilent)
      ? found(element)
      : nothing;
  },
});

const emptyWords = new Set(['ok', 'okay', 'yes', 'no', 'submit', 'click here']);

const buttonWords = ruleOf({
  page: 'button',
  about: 'Button labels that name what happens',
  message:
    '"{{words}}" leaves people to guess what happens. Start with a verb and name the result, such as "Delete 3 orders" or "Save changes".',
  check: ({ element, name }) => {
    if (name !== 'Button') return nothing;
    const words = withHosts(element)
      .map(wordsOf)
      .find((text) => text !== '');
    return words !== undefined && emptyWords.has(words.toLowerCase().replace(/[.!…]+$/, ''))
      ? found(element, { words })
      : nothing;
  },
});

const fieldLabel = ruleOf({
  page: 'field',
  about: 'A label for every field, not only a placeholder',
  message:
    'The placeholder is the only name of this {{name}}, and it goes away when people type. Put it in a <Field> with a <FieldLabel>. In a search box an aria-label is enough.',
  check: ({ element, name, nameOf }) => {
    if (!fields.includes(name) || attributeOf(element, 'placeholder') === undefined) return nothing;
    if (hasSpread(element) || hasAny(element, [...names, 'id', 'aria-hidden'])) return nothing;
    const around = ancestorsOf(element).filter(isElement);
    const isNamed = around.some((node) => labels.includes(nameOf(node)));
    const isInOwnComponent = around.some((node) => isOwnComponent(node, nameOf));
    return isNamed || isInOwnComponent ? nothing : found(element, { name });
  },
});

const readOnlyField = ruleOf({
  page: 'input',
  about: 'No readOnly on a field that people change with a press or with keys',
  message:
    'This {{name}} is readOnly, yet {{handler}} changes it. readOnly draws a gray plate that says nobody can change it. Use inputMode="none" instead, which only keeps the phone keyboard away.',
  check: ({ element, name }) => {
    if (!fields.includes(name) || !isOn(attributeOf(element, 'readOnly'))) return nothing;
    const handler = ['onClick', 'onKeyDown', 'onPointerDown', 'onMouseDown'].find(
      (event) => attributeOf(element, event) !== undefined
    );
    return handler === undefined ? nothing : found(element, { name, handler });
  },
});

const popoverWidth = ruleOf({
  page: 'popover',
  about: 'No max-w-(--available-width) on a popover',
  message:
    'While a popover is measured, --available-width means "as narrow as the content", so the popover opens beside its trigger. Take the class off. The popup stays inside the screen by itself.',
  check: ({ element, name }) => {
    const className = attributeOf(element, 'className');
    const isLimited =
      name === 'PopoverPopup' &&
      className !== undefined &&
      [className, ...below(className)].some(
        ({ value, type }) =>
          (typeof value === 'string' && value.includes('max-w-(--available-width)')) ||
          (type === 'TemplateElement' && value.raw.includes('max-w-(--available-width)'))
      );
    return isLimited ? found(className) : nothing;
  },
});

const tooltipOnDisabled = ruleOf({
  page: 'tooltip',
  about: 'A disabled button with a tooltip keeps its focus',
  message:
    'This button is disabled, so its tooltip never opens and nobody learns why it is off. {{fix}}',
  check: ({ element, name, nameOf }) => {
    if (name !== 'TooltipTrigger') return nothing;
    const inside = [attributeOf(element, 'render'), ...element.children].filter(Boolean);
    // asChild is how shadcn/ui on Radix hands a trigger its button. Nothing there keeps the focus.
    const fix =
      attributeOf(element, 'asChild') === undefined
        ? 'Add focusableWhenDisabled to the button.'
        : 'Leave the button on, and say what is missing when people press it.';
    return inside
      .flatMap((node) => [node, ...below(node)])
      .filter(isElement)
      .filter((node) => nameOf(node) === 'Button' && !hasSpread(node))
      .filter((node) => hasAny(node, ['disabled']) && !hasAny(node, ['focusableWhenDisabled']))
      .flatMap((node) => found(node, { fix }));
  },
});

const rules = {
  'one-main-button': oneMainButton,
  'overlay-title': overlayTitle,
  'icon-button-name': iconButtonName,
  'button-words': buttonWords,
  'field-label': fieldLabel,
  'read-only-field': readOnlyField,
  'popover-width': popoverWidth,
  'tooltip-on-disabled': tooltipOnDisabled,
};

const plugin = { meta: { name: 'cc-ui', version: '1.0.0' }, rules };

// For ESLint: spread it into eslint.config.mjs and every rule is on.
export const recommended = {
  plugins: { 'cc-ui': plugin },
  rules: Object.fromEntries(Object.keys(rules).map((name) => [`cc-ui/${name}`, 'error'])),
};

export default plugin;
