# Verdant Dark

Verdant Dark is a VS Code theme extension that delivers deep onyx chrome, terminal-green active states, and hue-preserving file icons for fast file-tree scanning.

## Install

```bash
code --install-extension verdant-dark-1.0.0.vsix
```

Then set:

- `workbench.colorTheme`: `Verdant Dark`
- `workbench.iconTheme`: `Verdant Dark Icons`

## Screenshots

![Verdant Dark editor layout](media/screenshot-1.png)
![Verdant Dark settings and sidebar](media/screenshot-2.png)
![Verdant Dark combined preview](media/screenshot-3.png)

## Design Token Map

All colors are resolved from `colors_and_type.css` in the Verdant design system.

| Token | Value |
| --- | --- |
| `--vd-bg-0` | `#0a0d0c` |
| `--vd-bg-1` | `#0e1211` |
| `--vd-bg-2` | `#121715` |
| `--vd-bg-3` | `#171d1b` |
| `--vd-bg-4` | `#1d2422` |
| `--vd-bg-5` | `#263029` |
| `--vd-bg-6` | `#2f3a34` |
| `--vd-fg-0` | `#e8f0ec` |
| `--vd-fg-1` | `#c9d4cd` |
| `--vd-fg-2` | `#8a998f` |
| `--vd-fg-3` | `#5a6863` |
| `--vd-green-400` | `#34c77a` |
| `--vd-green-300` | `#5fd991` |
| `--vd-green-500` | `#1faa62` |
| `--vd-info` | `#5eb7ff` |
| `--vd-warn` | `#f5c451` |
| `--vd-error` | `#f47171` |
| `--vd-syn-comment` | `#4d6059` |
| `--vd-syn-keyword` | `#c792ea` |
| `--vd-syn-string` | `#9ecb6a` |
| `--vd-syn-number` | `#f4a261` |
| `--vd-syn-function` | `#7dd3fc` |
| `--vd-syn-type` | `#34c77a` |
| `--vd-syn-constant` | `#ff8b6b` |
| `--vd-syn-operator` | `#a3b8ae` |
| `--vd-syn-tag` | `#f47171` |
| `--vd-syn-attribute` | `#f5c451` |
| `--vd-syn-punctuation` | `#8a998f` |

## What Ships

- One dark color theme contribution: `Verdant Dark`
- One icon theme contribution: `Verdant Dark Icons`
- File-card SVG icons for JS/TS/JSX/TSX/MD/CSS/HTML/JSON/PY/RS/GO/PNG/TXT/ENV plus lock and generic file
- Green closed/open folder icons (`#34c77a` / `#5fd991`)

## Notes

- `publisher` and `repository` in `package.json` are placeholder values and should be replaced before publishing.
- No runtime code is required; this extension contributes static themes only.

## License

MIT. See [LICENSE](LICENSE).
