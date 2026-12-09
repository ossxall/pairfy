# Typography system · Pairfy

Font: Inter Variable. Reading base: `0.9375rem = 15px`. Tokens live in
`src/assets/css/main.css` and are applied with `type-*` classes. The hierarchy
uses Fibonacci as a reference (13, 21, and 34 px), with intermediate sizes to
preserve readability and a clear separation between roles.

| Token | Size / line height | Weight | Tracking | Example usage |
| --- | --- | ---: | ---: | --- |
| `display` | 34 / 42 px (`2.125 / 2.625rem`) | 700 | `-0.025em` | `2.400` — highlighted figure |
| `title-1` | 21 / 29 px (`1.3125 / 1.8125rem`) | 700 | `-0.02em` | Home |
| `title-2` | 18 / 26 px (`1.125 / 1.625rem`) | 600 | `-0.015em` | Trending topics |
| `body-lg` | 18 / 26 px (`1.125 / 1.625rem`) | 400 | `-0.01em` | Post text in detail view |
| `body` | 15 / 22 px (`0.9375 / 1.375rem`) | 400 | `-0.009em` | Good design does not ask for attention. |
| `label` | 15 / 20 px (`0.9375 / 1.25rem`) | 600 | `-0.009em` | Lucía Martín · For you |
| `caption` | 13 / 18 px (`0.8125 / 1.125rem`) | 400 | `-0.003em` | `@lucia.martin · 12 min` |
| `micro` | 11 / 14 px (`0.6875 / 0.875rem`) | 500 | `+0.008em` | COMMUNITY · DESIGN |

Counters use `font-variant-numeric: tabular-nums`. Input fields stay at `1rem`
(16 px) to prevent automatic zoom on iOS. Semantic text and surface colors are
defined to maintain WCAG AA contrast in both light and dark mode.

## Size scale

Spacing and component sizes use a Fibonacci-based scale:
`5, 8, 13, 21, 34, 55, 89 px` (`fib-1` to `fib-7`). Tailwind tokens live in
`src/assets/css/main.css`; larger sizes are prioritized for touch targets and
intermediate sizes for spacing and padding. The type scale remains independent
from the spacing scale to preserve readability, while still using Fibonacci as a
reference for hierarchy.
