# CC UI

[![CI](https://github.com/boldurean/cc-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/boldurean/cc-ui/actions/workflows/ci.yml)
[![Security](https://github.com/boldurean/cc-ui/actions/workflows/security.yml/badge.svg?branch=main)](https://github.com/boldurean/cc-ui/actions/workflows/security.yml)

React components on Base UI and Tailwind CSS 4, each with guidelines for using it well.

Docs: https://ui.boldurean.com

## Use it

Add every component to a new Vite app:

```bash
npx shadcn@latest init -t vite -b base https://ui.boldurean.com/r/ui.json
```

Or add one component to an app you have:

```bash
npx shadcn@latest add https://ui.boldurean.com/r/button.json
```

The CLI copies the code into your app and writes the theme into your CSS file. [Installation](https://ui.boldurean.com/docs/installation) covers the fonts and dark mode.

## Work on it

You need Node 24 and pnpm.

```bash
make setup
```

This installs the dependencies and runs the docs site at http://localhost:3000. `make` lists every other task, such as `make check` for types, lint, format and tests.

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

MIT, see [LICENSE](LICENSE). Some components adapt code that others released under the MIT license. Their notices are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
