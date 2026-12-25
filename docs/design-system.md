# Design system

Package: **`@ragab/ui`** · tokens: **`@ragab/themes`** · docs: Storybook

## Layers

```
Themes (CSS vars) → Primitives → Terminal chrome → Patterns (site)
Page tokens (CSS vars) → Page parts (home, blog)
```

| Layer | Examples |
| --- | --- |
| Tokens | `--bg`, `--fg`, `--bright`, `--accent`, spacing, type |
| Primitives | `Text`, `Kbd`, `Badge`, `Dot` |
| Terminal | `Shell`, `Titlebar`, `Output`, `Line`, `Prompt`, `PromptRow`, `Cursor`, `Hint` |
| Patterns | `ThemeProvider` / `useTheme`, full terminal shell |
| Page | `Keyboard`, `Screen`, `ScreenPanel`, `TalkPanel`, `Slip`, `SlipsNote`, `PostList`, `PageHeader`, `PageFooter` |

## Theming

- Default: **rose-pine**
- 60+ palettes in `@ragab/themes`
- Apply via `applyTheme(name)` or `ThemeProvider`
- Persist: `localStorage` key `ragab.dev.theme`
- Storybook: paintbrush toolbar switches themes globally

## Page surface

The home page and blog import `@ragab/ui/page` and `@ragab/ui/page.css`. Their colours come from
`@ragab/themes/page.css`, which reuses the palette token names but isn't in the theme picker. Type is Familjen
Grotesk, self-hosted. Page parts render to plain HTML, so keep them free of hooks.

The home page's keyboard works from `bindKeyboard` and `bindSlips`: a few lines of script that set attributes, while CSS
does the showing. Every panel is in the HTML, and all of them share one grid cell so the keys never move.

## Visual rules (hard)

| Allowed | Disallowed |
| --- | --- |
| Flat solid fills (`var(--bg)`, `var(--panel)`) | **CSS gradients** (`linear-`, `radial-`, `conic-`, `repeating-*`) |
| 1px borders, `border-radius: 0` | Soft cards, heavy shadows, rounded chrome |
| Token colors only | Hard-coded palette hex in components |

No vignettes, scanline overlays, or gradient washes. TUI = flat terminal surface. The page is flat and square too,
apart from the keyboard, which is a picture of a real one.

## Motion

Subtle, terminal-native:

- Shell enter (`ragab-shell-in`)
- Line stagger (`ragab-line-in`)
- Theme flash (~80ms flat wash)

All respect `prefers-reduced-motion`.

## Storybook

```bash
pnpm storybook
# Foundation / Primitives / Page / Terminal / Patterns
```

## Consuming in Astro

```tsx
import { TerminalApp } from "../components/TerminalApp";
// client:idle island using @ragab/ui

import { Slip } from "@ragab/ui/page";
// no client directive: static HTML
```

Do not import Astro into `@ragab/ui` — keep the package React-only.
