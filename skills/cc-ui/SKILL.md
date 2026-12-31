---
name: cc-ui
description: Build React interfaces with CC UI, a design system of components on Base UI and Tailwind CSS 4 with the rules for using them well, shared as a shadcn registry. Use when adding, composing, styling or wording CC UI components (buttons, dialogs, menus, selects, forms, tables, toasts, sidebars and more), when setting up a project for CC UI, or when reviewing UI code that uses it.
license: MIT
compatibility: React 19, Tailwind CSS 4, @base-ui/react and the shadcn CLI.
---

# CC UI

CC UI is a design system for React, built on Base UI and Tailwind CSS 4 and shared as a shadcn registry at https://cc-ui.dev. The CLI copies each component into the app, so the code is the app's own. Every component comes with guidelines: when to use it, how to word it and how it behaves.

Every rule follows from four principles. **Calm**: the work stands in front, the app steps back. **Clear**: one look is enough. **Consistent**: learn it once, use it everywhere. **Kind**: it forgives, and it leaves nobody out. When no rule fits, ask these four. https://cc-ui.dev/docs/principles.md

## Where the answers are

- `references/components.md`: every component, with what it is for, its install command, every name it exports and a link to its full docs. Start here to pick a component.
- `references/foundations.md`: the guideline pages every component follows.
- `references/hooks.md`: hooks for everyday work, such as copying, picking from a list and knowing the width of the screen.
- `https://cc-ui.dev/docs/<name>.md`: the full page of a component in Markdown, with its guidelines, every prop, its parts and runnable examples. Read it before writing code with a component you have not used yet.
- `https://cc-ui.dev/docs/scenes/<name>.md`: the component in pieces of real screens, such as rows people pick or a server that says no. Look there when the component page has no example close to your task. The top of the component page names its scenes.
- `https://cc-ui.dev/llms.txt` lists the pages, `https://cc-ui.dev/llms-full.txt` holds all of them.
- With the shadcn MCP server connected and `@cc` registered (`npx shadcn@latest registry add '@cc=https://cc-ui.dev/r/{name}.json'`), search, view and add CC UI components through it. Setup: https://cc-ui.dev/docs/agents.md

Never invent a prop, a part or a variant. If the docs page does not show it, it does not exist.

## Set up a project

A new Vite app on Base UI with the theme, the fonts, every component and a provider for light and dark, in one command:

```bash
npx shadcn@latest init -t vite -b base https://cc-ui.dev/r/style.json https://cc-ui.dev/r/ui.json https://cc-ui.dev/r/fonts.json https://cc-ui.dev/r/theme-provider.json
```

In an app that already has React 19, Tailwind CSS 4 and the `@/` alias:

```bash
npx shadcn@latest init
npx shadcn@latest add https://cc-ui.dev/r/ui.json
```

Or one component at a time, such as `npx shadcn@latest add https://cc-ui.dev/r/button.json`. The CLI adds the helpers and the colors the component needs and the app lacks, and leaves the colors the app has. Then:

- For the look of CC UI, add the theme once with `npx shadcn@latest add https://cc-ui.dev/r/style.json`. It writes over the colors in the CSS file, so ask first in an app that has its own.
- To change the look, change the theme and never single parts: the roles such as `--primary`, `--font-sans`, `--spacing` in `rem`, and `--radius`. All apps of a company share one theme. https://cc-ui.dev/docs/theming.md
- In an app that exists already, add Inter Tight and JetBrains Mono once with `npx shadcn@latest add https://cc-ui.dev/r/fonts.json`, unless the app keeps its own fonts. The CLI loads them with `next/font` in Next.js and as Fontsource imports in the CSS file elsewhere.
- Wrap the app in an element with `isolation: isolate`, and set `position: relative` on `body`, so popups stay on top and backdrops cover the screen on iOS.
- Put the `dark` class on `html` for dark mode, before the page paints. `useTheme` from `@/components/theme-provider` gives `theme` and `setTheme` for a switch. An app from another command may still flip on the letter D: `npx shadcn@latest add https://cc-ui.dev/r/theme-provider.json` replaces that file.

Details: https://cc-ui.dev/docs/installation.md

To update a component, add it again. `--dry-run` names the files that would change and `--diff <file>` shows the lines. Files the app changed itself keep their changes: take the new lines over by hand, never with `--overwrite`.

## Write the code

1. Find the component in `references/components.md`. Prefer a CC UI component, or several composed, over custom markup. For a job that needs several parts, such as deleting, waiting or saving, start in `references/patterns.md`: each page says which part to take, with the rules and runnable code.
2. Read its docs page for the props and an example close to the task. The pages are long, so read one up to `## Examples`, then list its `###` headings and open only the example you need.
3. Import from `@/components/ui/<name>`, using the names the index lists.
4. Check the result against the rules and the checklist below.

### Compose the Base UI way

- Use `render`, never `asChild`. A trigger or close that should look like a button takes `render={<Button />}`, such as `<DialogTrigger render={<Button variant="outline" />}>Rename…</DialogTrigger>`.
- Overlays follow one shape: root, trigger, popup, then the content parts. A dialog is `Dialog`, `DialogTrigger`, `DialogPopup` with `DialogHeader` (`DialogTitle`, `DialogDescription`), `DialogPanel` for the body, and `DialogFooter`. A menu is `Menu`, `MenuTrigger`, `MenuPopup` with `MenuItem`s. Check each component's docs for its parts.
- Popups are `*Popup`, scrolling bodies `*Panel`. shadcn names such as `DialogContent` are exported as aliases, so existing code keeps working, but write the CC UI names. https://cc-ui.dev/docs/primitives.md lists every alias and the file it comes from.
- A select takes its items first: `<Select items={options}>` with `SelectTrigger`, `SelectValue`, `SelectPopup` and `SelectItem`.
- Wrap every input in a `Field` with a `FieldLabel`, and add `FieldDescription` and `FieldError` where they help. Group related fields in a `Fieldset`, and submit with a `Form`.
- Show toasts with `toastManager.add({ title, description, type })` from `@/components/ui/toast`. Wrap the app once in `ToastProvider`, and in `AnchoredToastProvider` too for toasts tied to an element.
- For behavior a styled part does not cover, a component built on a Base UI part also exports it, such as `DialogPrimitive`. The index and the Primitives page list them.

### Forms

- A few fields with simple rules need only `Form`. With rows, fields that depend on each other, a date picker, a file, an answer of the server or changes to save, take TanStack Form and follow https://cc-ui.dev/docs/forms.md.
- Join the library to our fields in one small `FormField`, with the label, the hint and the errors around a control. The control takes `value={field.state.value}` and `onValueChange={field.handleChange}`. Leave out `handleBlur`, it takes the answer of the server away.
- Keep all rules in one Zod schema, each with its own message, and check with `revalidateLogic()`: when people send, then while they fix it. Never copy values into `useState`.
- Frame it with a plain `<form noValidate>`. After `await form.handleSubmit()` call `focusFirstError` from `@/components/ui/form` with the `<form>` element, which is `event.currentTarget`, kept before the `await`. The button takes `type="submit"`, `loading` and `focusableWhenDisabled`.

### Charts

- Charts have a command of their own: `npx shadcn@latest add https://cc-ui.dev/r/charts.json`. It adds `Chart`, the colors, and `@tanstack/charts` in the version CC UI was tested with. `ui.json` leaves them out.
- Write them with the API of TanStack Charts: `defineChart` with marks and scales, given to `Chart` from `@/components/ui/charts` in place of theirs. There are no wrappers such as `BarChart`. https://cc-ui.dev/docs/charts.md says which kind fits which question, and each kind has a page of its own.
- Keep a definition outside of the component. When it needs state or props, build it with a function in `useMemo`, so it changes only with them.
- Every `Chart` has an `ariaLabel` that says the news, such as "Tickets by site. Dublin has the most, 318", and a `height`. Next to a list or a button, `onSelect` tells what people pressed.
- Give links, ticks and labels a `key`. Wrap marks that only decorate in `decorative()`, so the keyboard skips them.
- Take colors from `var(--chart-petrol)`, `-orange`, `-amber`, `-teal`, `-sky`, `-gray` and `-soft`. One line of data has one color. A second color means a second thing. White text goes on petrol only.
- Next to a chart every button is `outline`: the chart is the colorful thing on the screen.
- Set `initialWidth` on a small chart, so the server draws it at its real size. In a narrow place `defineChart(({ width }) => …)` leaves out what people need least. Then `tooltip`, `focus`, `focusRing`, `svgAnimation`, `controls` and `cursor` go into a second argument, `defineChart(({ width }) => ({ … }), { tooltip })`. Inside of the function they do nothing.
- When the numbers change, add `svgAnimation: { duration: 400, easing: 'ease-out' }` to the definition and a stable `key` to each mark. Only a line that rolls or a spring needs `RendererChart` with `motion()` from `@tanstack/charts/motion`. A chart that runs by itself has a Pause button. While people drag a brush or zoom, `svgAnimation` is `false`, and only a button turns it on. A ring moves by a tenth of the circle at most, a bigger change comes at once.
- A name goes inside of a bar only when the whole name fits. White on a dark bar that is too short cannot be read, so the name stands next to that bar.
- To save or copy a chart, make the picture with `chartPicture(box, { title, description, source })` from `lib/chart-picture`, then give it to `copyPicture`, or to `downloadChartImage` or `downloadChartSvg` from `@tanstack/charts/export`. Never draw a canvas yourself.
- To let people hide a series, use `interactiveColorLegend` with `controlledSignal`, and never build the buttons yourself. To point at several charts at once, give them one `createChartCursor()` with `match: 'x'`. For a part of a long time, put `brushX` on a small chart below the big one.

### Color

- Keep the frame gray: sidebars, bars, headers and the edges of cards. The color comes with the content, such as a chart, a badge or a photo.
- Fill one button per view: the main action uses the default variant, the rest are `outline`, `ghost` or `secondary`.
- Mark what is chosen in the same Cobalt: a ticked box, the selected tab. Don't add a second accent.
- Ask for a role, never a shade: `bg-primary`, `text-muted-foreground`, `border-border`, `bg-card`. Never a palette class such as `bg-cobalt-600` in components. The initials of a person are the one exception: they may have a family color, such as `bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300`.
- Keep red for loss: `destructive` only for actions that delete or lose something.
- Never say it with color alone: pair status color with an icon or a word.

### Layout

- Nest the corners: the outer radius is the inner radius plus the padding between them. Use the radius tokens only, and pick the radius by the height.
- Group with space before boxes. Scroll one way at a time.
- Work from 320 px wide, and follow the space, not the device.

### Type and icons

- Use Inter Tight for everything people read, and mono only for codes. Line up numbers that change or compare with tabular figures.
- Write in sentence case. Let text grow: no fixed heights around text.
- Use the same icon for the same action, size it by the text beside it, keep it one color, and name every icon that acts alone.

### Motion

- Give every motion a job, and move less what happens more. Whatever a shortcut opens or folds is instant.
- Stay under 300 ms, start fast and land softly. Animate `transform` and `opacity` with CSS transitions, not width, height or keyframes.
- For a short list whose rows come and go, and for a form that swaps its steps in one place, such as in a dialog, add `@cc/motion` and spread `useRowMotion()` or `useStepMotion(step)` on `motion` elements. Everything else moves with CSS, also a stepper whose steps open below each other.
- Never make people wait for motion, and never let it be the only sign. Under reduced motion, slides and growth become fades.

### Accessibility

- Name every icon-only control with `aria-label`. Give it a tooltip with the same words too, unless everyone knows the icon, such as a cross that closes.
- Put a visible label on every field. Keep the name people hear the same as the words they see.
- Keep the order on screen and in the code the same. Let Enter send a form. Move focus only when people do. Give every page its own title.

### Writing

- English, spelled the way the code is (color, center, gray), in sentence case. Speak to "you".
- Start a button with a verb that names the result: "Save changes", never "OK" or "Yes". End with an ellipsis when more is asked first: "Rename…".
- Say what went wrong and how to fix it. Use the placeholder for an example, never for the label. Write numbers as digits. Keep it short.

## Before you return code

- Every import, prop and part appears in the component's docs page.
- One filled button per view, and only role colors.
- Every field has a label, every icon-only control has a name.
- Every chart has an `ariaLabel` with the news, starts its bars at zero, and has no filled button beside it.
- Labels are verbs in sentence case, and errors say how to fix them.
- Overlays keep the root, trigger, popup order, with `render` for custom triggers.
- The linter reports no `cc-ui/` rule, when the project has `lint/cc-ui.mjs`. To add the rules: `npx shadcn@latest add https://cc-ui.dev/r/lint.json`, then https://cc-ui.dev/docs/lint.md to turn them on.
