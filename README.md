# CC UI

[![CI](https://github.com/boldurean/cc-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/boldurean/cc-ui/actions/workflows/ci.yml)
[![Security](https://github.com/boldurean/cc-ui/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/boldurean/cc-ui/actions/workflows/security.yml)

A design system for React, in code you own: components on Base UI and Tailwind CSS 4, the rules for using them well, and scenes from real work.

Docs: https://cc-ui.dev

## Use it

Add every component to a new Vite app:

```bash
npx shadcn@latest init -t vite -b base https://cc-ui.dev/r/style.json https://cc-ui.dev/r/ui.json https://cc-ui.dev/r/fonts.json https://cc-ui.dev/r/theme-provider.json
```

Or add one component to an app you have:

```bash
npx shadcn@latest add https://cc-ui.dev/r/button.json
```

The CLI copies the code into your app. The component takes the colors your app has. For ours, add the theme once with `npx shadcn@latest add https://cc-ui.dev/r/style.json`. [Installation](https://cc-ui.dev/docs/installation) covers the fonts, the layout for popups and dark mode.

## Use it with AI agents

Install the CC UI skill, so your coding agent knows every component, how to compose it on Base UI and the guidelines behind it:

```bash
npx skills add boldurean/cc-ui
```

Every docs page also has a Markdown version for agents, such as https://cc-ui.dev/docs/button.md, and https://cc-ui.dev/llms.txt lists them all. [AI and agents](https://cc-ui.dev/docs/agents) shows how to connect the shadcn MCP server too.

## Work on it

You need Node 24 and pnpm.

```bash
make setup
```

This installs the dependencies and runs the docs site at http://localhost:3000. Safari asks for https: with [mkcert](https://github.com/FiloSottile/mkcert) installed, run `make https` once, and the site moves to https://cc-ui.localhost:3000. `make` lists every other task, such as `make check` for types, lint, format and tests.

| Folder                      | What it holds                    |
| --------------------------- | -------------------------------- |
| `registry/default/ui`       | The components                   |
| `registry/default/examples` | The examples on the docs pages   |
| `registry/items`            | One registry entry per component |
| `content/docs`              | The docs pages                   |
| `src`                       | The docs site                    |

## Feedback

Report a bug or ask for a component in the [issues](https://github.com/boldurean/cc-ui/issues/new/choose).

## License

[MIT](LICENSE). [Third-party notices](THIRD-PARTY-NOTICES.md).
