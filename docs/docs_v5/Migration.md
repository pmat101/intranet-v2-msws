# Migration

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-DSN-001, part 6 of 6                |
| Revision       | v4.0, 23-Nov-26                               |
| Classification | INTERNAL                                      |

This part shows how the two stylesheets in this repository move onto the semantic tokens. Each app takes `pf-app-tokens.css` and `pf-reference.css` (or their synced copies from `shared/web`) first, then replaces its own names using the tables below, then removes its old token block. Where a row says "remove", the old token has no place in the system.

## 1. BD app: `app/assets/tokens.css`

| Old token        | Light value | New token                                     | Notes                                                       |
| ---------------- | ----------- | --------------------------------------------- | ----------------------------------------------------------- |
| `--bg`           | #F5F8F4     | `--pf-elevation-surface`                      | The page ground becomes white                               |
| `--card`         | #FFFFFF     | `--pf-color-background-brand-subtlest`        | Cards become Green 100; a plain white card uses `.pf-card--quiet` |
| `--ink`          | #0D2019     | `--pf-color-text`                             |                                                             |
| `--ink-soft`     | #4C6156     | `--pf-color-text-subtlest`                    | Or `-subtle` on Green 100 panels                             |
| `--line`         | #DEE8DF     | `--pf-color-border`                           | Input borders move to `--pf-color-border-bold`               |
| `--pine`         | #0E3A2C     | `--pf-color-text-brand`                       | Headings become Green 700                                   |
| `--pine-a`, `--pine-b` | gradient | remove                                    | The gradient header band is replaced by the common header   |
| `--moss`         | #2E7E5A     | `--pf-color-background-brand-bold`            | Green 700                                                   |
| `--moss-soft`    | #E2EFE7     | `--pf-color-background-brand-subtlest`        |                                                             |
| `--amber`        | #F27B21     | `--pf-color-background-brand-bold`            | The amber primary (2.75:1 with white) is withdrawn           |
| `--amber-deep`   | #D8620F     | `--pf-color-background-brand-bold-hovered`    |                                                             |
| `--amber-soft`   | #FDEBDC     | `--pf-color-background-warning`               | Only where it marked a warning; otherwise remove            |
| `--river`        | #2E7FA3     | `--pf-color-text-information`                 |                                                             |
| `--danger`       | #B3372B     | `--pf-color-text-danger`                      |                                                             |
| `--hero-ink`, `--hero-sub` | light on dark band | remove                         | No hero band                                               |
| `--font-body`    | Aptos stack | `--pf-font-family-sans`                       |                                                             |
| `--font-mono`    | Aptos Mono  | `--pf-font-family-mono`                       |                                                             |
| `--radius-card`  | 14 px       | `--pf-radius-control`                         | 4 px                                                        |
| `--radius-input` | 10 px       | `--pf-radius-control`                         | 4 px                                                        |
| `--space`        | 8 px        | `--pf-space-100` and the scale                |                                                             |

The `@media (prefers-color-scheme: dark)` block is removed; the dark values come from `data-theme` (Design.md, section 6).

## 2. Admin draft, to become Assets: `admin-dashboard/public/style.css`

| Old token                       | New token                                        | Notes                                                         |
| ------------------------------- | ------------------------------------------------ | ------------------------------------------------------------- |
| `--brand`, `--accent-2`         | `--pf-color-background-brand-bold`               | #199D67 and #127F52 become Green 700                           |
| `--accent`                      | `--pf-color-text-brand` or `-background-brand-bold` | By use: text or fill                                       |
| `--accent-hover`                | `--pf-color-background-brand-bold-hovered`       |                                                               |
| `--accent-ink`                  | `--pf-color-text-inverse`                        |                                                               |
| `--accent-soft`                 | `--pf-color-background-brand-subtlest`           |                                                               |
| `--accent-soft-2`               | `--pf-color-background-brand-subtle`             | The input focus halo is replaced by the focus ring            |
| `--brand-blue`, `--brand-leaf`, `--brand-sky` | remove                             | Logo colours are not interface colours                        |
| `--grad`                        | remove                                           | No gradients                                                  |
| `--bg`                          | `--pf-elevation-surface`                         |                                                               |
| `--bg-2`                        | `--pf-color-background-neutral`                  |                                                               |
| `--card`                        | `--pf-elevation-surface` with a hairline, or `--pf-color-background-brand-subtlest` | Quiet card or card                  |
| `--ink`                         | `--pf-color-text`                                |                                                               |
| `--ink-2`                       | `--pf-color-text-subtle`                         |                                                               |
| `--muted`, `--slate`            | `--pf-color-text-subtlest`                       |                                                               |
| `--line`                        | `--pf-color-border`                              |                                                               |
| `--line-2`                      | `--pf-color-border-bold`                         | For controls                                                  |
| `--ok`, `--ok-soft`             | `--pf-color-text-success`, `--pf-color-background-success` |                                                     |
| `--warn`, `--warn-soft`         | `--pf-color-text-warning`, `--pf-color-background-warning` |                                                     |
| `--danger`, `--danger-soft`     | `--pf-color-text-danger`, `--pf-color-background-danger`   |                                                     |
| `--blue`, `--blue-soft`, `--sky`, `--sky-soft` | `--pf-color-text-information`, `--pf-color-background-information` |                         |
| `--violet`, `--violet-soft`, `--leaf`, `--leaf-soft` | remove                       | Status colours come from the five statuses only               |
| `--shadow-sm`, `--shadow`       | remove                                           | Surfaces are separated by tint and hairlines                  |
| `--shadow-lg`                   | `--pf-elevation-shadow-overlay`                  | Dialogs and menus only                                        |
| `--r`                           | `--pf-radius-overlay` or `--pf-radius-control`   | 8 px for dialogs and menus, 4 px for the rest                 |
| `--r-sm`                        | `--pf-radius-control`                            |                                                               |
| `--top-h`                       | `--pf-size-header`                               |                                                               |
| `--side-w`                      | 264 px category index                            | Components, section 8.2                                       |
| `--ease`                        | `--pf-motion-ease-standard`                      |                                                               |

## 3. Admin draft, screen by screen

Measured in the browser on 23 November 2026, with the change each one needs.

| Found                                                                                       | Change                                                                                                             |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Printing with the dark theme on gives white headings on white paper and near-black table cards | The print block in `pf-app-tokens.css` (Patterns, section 8.2)                                                    |
| No `@page` rule; toolbar, filter chips, checkboxes and paging print; the chip row is cut at A4 width | `@page` and the print rules in `pf-reference.css` (Patterns, section 8)                                    |
| No classification on printed pages                                                          | The print classification footer (Patterns, section 8.6)                                                            |
| No table can be sorted; headers have no `aria-sort`                                         | Sortable headers (Components, section 6.1); the server sorts paged registers                                       |
| Tab leaves an open dialog for the page behind                                                | The native `<dialog>` with `showModal()` (Components, section 7.1) in place of the `div` built by `modal()`        |
| Green accent text at 4.41:1 on white and on Green 100; the "0" count badge at 3.37:1; blue and pale-green initials at 3.57 to 3.97:1 | Green 700 for brand text; counts in subtlest text without a badge; initials as Green 700 on Green 100 |
| Text at 10.5 to 13 px in initials, counts, codes and chips                                  | 16 px floor; hierarchy by weight and colour                                                                        |
| Seven status colours, including violet and orange dots                                     | The Assets status table (Components, section 4.1)                                                                  |
| Theme cycles Auto, Light, Dark on one button                                                | Light, Dark and Match device in the person's menu                                                                  |
| Own sign-in screen                                                                          | Microsoft sign-in                                                                                                  |
| Named "Admin MIS"                                                                           | Named Assets                                                                                                       |
| A 401 from the session check is logged as a console error on the sign-in screen            | Check the session without a failing request, or treat 401 as the expected signed-out answer                         |

These already meet the system and are kept: focus rings on every control in both themes, dark mode text contrast, the dialog's Escape, Close button and backdrop behaviour, and focus returning to the control that opened a dialog.

## 4. Order

1. Copy the two stylesheets in and wrap pages in `.pf`.
2. Replace old token names using the tables above; remove the old token blocks.
3. Replace the header with the common header and add the classification footers.
4. Rebuild the data grids with sortable headers and the dialogs on `<dialog>`.
5. Run the release checks in `Accessibility.md`, section 2.

<br>

INTERNAL
