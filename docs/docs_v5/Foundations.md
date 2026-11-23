# Foundations

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-DSN-001, part 2 of 6                |
| Revision       | v4.0, 23-Nov-26                               |
| Tokens         | `tokens/pf-app-tokens.css`                    |
| Classification | INTERNAL                                      |

## 1. Token layers

The tokens come in two layers. Foundation ramps (`--pf-ramp-*`) name every colour once and are read only by the semantic layer. Semantic tokens (`--pf-color-*`, `--pf-elevation-*` and the rest) say what a value is for, change with the theme, and are the only tokens a page or component may use. A component that needs a value the semantic layer lacks is a reason to add a semantic token, never to reach for a ramp.

Semantic names follow `--pf-{category}-{property}-{role}-{emphasis}-{state}`, reading from general to specific, for example `--pf-color-background-brand-bold-hovered`. Emphasis runs subtlest, subtle, (default), bold.

## 2. Colour

### 2.1 Foundation ramps

| Ramp    | Steps and values                                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------ |
| Ink     | Ink #112A1E                                                                                                        |
| Green   | 100 #EAF5EE, 200 #C4E3CF, 700 #0B7743, 900 #123A28                                                                 |
| Leaf    | 400 #67C879                                                                                                        |
| Neutral | 100 #F5F7F6, 300 #D2D8D5, 500 #7D8783, 700 #69726E, 800 #2F3833, 900 #3A413E, 1000 #18221D                          |
| Gold    | 100 #FFF3CC, 300 #FFCA37, 700 #7A5200, 900 #3B2B06                                                                 |
| Red     | 100 #FBE9E7, 300 #F5A39A, 700 #B42318, 900 #401512                                                                 |
| Blue    | 100 #E4EDF8, 600 #3671C0, 700 #2B5A9B, 900 #132A47                                                                 |
| Sky     | 400 #62B6E8, 500 #2F98D3                                                                                           |
| Clay    | 600 #A65A2E                                                                                                        |

### 2.2 Text and links

| Token                       | Use                                              | Light       | Dark        |
| --------------------------- | ------------------------------------------------ | ----------- | ----------- |
| `--pf-color-text`           | Default text, table text, labels                 | Ink         | White       |
| `--pf-color-text-subtle`    | Long running text; captions on Green 100 panels  | Neutral 900 | Green 100   |
| `--pf-color-text-subtlest`  | Captions, help, counts, "as of" lines, footers   | Neutral 700 | Neutral 300 |
| `--pf-color-text-brand`     | H1, H2, eyebrows, the current tab or section     | Green 700   | Leaf 400    |
| `--pf-color-link`           | Links                                            | Green 700   | Leaf 400    |
| `--pf-color-text-inverse`   | Text on brand-bold and inverse grounds           | White       | Ink         |
| `--pf-color-text-disabled`  | Disabled controls, with the disabled ground      | Neutral 700 | Neutral 500 |

Subtlest text (Neutral 700) is used only on white or Neutral 100. On Green 100 cards and table bands it falls to 4.44:1, so captions there use subtle text. `pf-reference.css` applies this inside `.pf-card`.

### 2.3 Surfaces and backgrounds

| Token                                       | Use                                                | Light       | Dark         |
| ------------------------------------------- | -------------------------------------------------- | ----------- | ------------ |
| `--pf-elevation-surface`                    | Page ground                                        | White       | Ink          |
| `--pf-elevation-surface-raised`             | Panels that sit on a tinted ground                 | White       | Neutral 1000 |
| `--pf-elevation-surface-overlay`            | Dialogs, menus                                     | White       | Neutral 1000 |
| `--pf-color-background-neutral`             | Quiet panels, wells, quiet key figures, hover      | Neutral 100 | Neutral 1000 |
| `--pf-color-background-neutral-hovered`     | Button and data grid row hover                     | #EBEFED     | #202B26      |
| `--pf-color-background-brand-subtlest`      | Cards, launcher tiles, initials, selected rows     | Green 100   | Green 900    |
| `--pf-color-background-brand-subtle`        | Selected rows in data grids                        | Green 200   | #1A4A34      |
| `--pf-color-background-brand-bold`          | Primary buttons, key figure tiles                  | Green 700   | Leaf 400     |
| `--pf-color-background-brand-bold-hovered`  | Primary button hover                               | #096438     | #82D491      |
| `--pf-color-background-inverse`             | Toasts                                             | Ink         | Green 100    |
| `--pf-color-scrim`                          | Behind a dialog: the one use of transparency       | Ink at 50%  | Black at 60% |

### 2.4 Borders, focus and accent

| Token                         | Use                                         | Light       | Dark        |
| ----------------------------- | ------------------------------------------- | ----------- | ----------- |
| `--pf-color-border`           | Hairlines, dividers, table rules            | Neutral 300 | Neutral 800 |
| `--pf-color-border-bold`      | Borders of inputs, buttons and checkboxes   | Neutral 700 | Neutral 500 |
| `--pf-color-border-brand`     | Current tab or section underline; selected  | Green 700   | Leaf 400    |
| `--pf-color-border-focused`   | The focus ring                              | Blue 600    | Sky 400     |
| `--pf-color-border-danger`    | Invalid field, destructive button outline   | Red 700     | Red 300     |
| `--pf-color-accent`           | The one gold marker per page; never text    | Gold 300    | Gold 300    |

### 2.5 Status

| Status      | Light text on ground      | Dark text on ground        | Words used with it                                   |
| ----------- | ------------------------- | -------------------------- | ---------------------------------------------------- |
| Success     | Green 700 on Green 100    | Leaf 400 on Green 900      | Done, Verified, Renewed, In stock, Active            |
| Warning     | Gold 700 on Gold 100      | Gold 100 on Gold 900       | Caution, Due, Stalled n days, Under repair           |
| Danger      | Red 700 on Red 100, bold  | Red 300 on Red 900, bold   | Overdue, Critical                                    |
| Information | Blue 700 on Blue 100      | Sky 400 on Blue 900        | Note, Quoted, Issued                                 |
| Neutral     | Neutral 900 on Neutral 100| Neutral 300 on Neutral 1000| Lost, Closed, Cancelled, Scrapped, Inactive, Not due |

Red is for status only, never for decoration or emphasis.

### 2.6 Measured contrast

Every pair below was measured with the WCAG 2.1 formula. The threshold is 4.5:1 for text and 3:1 for control borders, focus rings and chart marks.

| Pair                                        | Light  | Dark   |
| ------------------------------------------- | ------ | ------ |
| Default text on surface                     | 15.29  | 15.29  |
| Subtle text on surface                      | 10.47  | 13.68  |
| Subtlest text on surface                    | 4.96   | 10.57  |
| Subtlest text on neutral panel              | 4.61   | 11.30  |
| Brand text on surface                       | 5.62   | 7.36   |
| Brand text on brand-subtlest (cards)        | 5.03   | 6.09   |
| Inverse text on brand-bold (primary button) | 5.62   | 7.36   |
| Control border on surface                   | 4.96   | 4.12   |
| Focus ring on surface                       | 4.91   | 6.82   |
| Focus ring on brand-subtlest                | 4.39   | 5.64   |
| Success lozenge                             | 5.03   | 6.09   |
| Warning lozenge                             | 6.24   | 12.35  |
| Danger lozenge                              | 5.61   | 7.94   |
| Information lozenge                         | 5.85   | 6.47   |
| Neutral lozenge                             | 9.73   | 11.30  |
| Ink on the gold marker                      | 10.01  | 10.01  |

### 2.7 Rules

1. Gold 300 is the single accent: one marker per page, never text and never under white text. Zone A pages use none.
2. Never tint by opacity; use the ramp step. The scrim is the one exception.
3. Every app is Perfact Green. Apps are told apart by their name in the header, never by a colour of their own.
4. Company colours appear only on content about that one company; P13 team colours only as a small swatch beside the team name.

## 3. Typography

### 3.1 Families

| Token                      | Stack                                                    | Use                                       |
| -------------------------- | -------------------------------------------------------- | ----------------------------------------- |
| `--pf-font-family-sans`    | Fira Sans, Hind, Aptos, Segoe UI, system-ui              | Everything by default                      |
| `--pf-font-family-mono`    | Fira Mono, Aptos Mono, Cascadia Mono, Consolas           | IDs, P-Codes, amounts, dates in tables, key figures |
| `--pf-font-family-dense`   | Fira Sans Condensed, Fira Sans, Aptos Narrow             | Wide data grids (`.pf-grid--dense`)        |
| `--pf-font-family-hindi`   | Hind, Nirmala UI                                         | Text marked `lang="hi"`                    |

The WOFF2 files are self-hosted from `shared/web` with their licences and `font-display: swap`. No page loads fonts from an outside host. If the typeface decision goes to Aptos, the `@font-face` rules are removed and every stack falls through to Aptos with no other change.

### 3.2 Scale

Nothing on screen is smaller than 16 px, including labels, table headers, captions, lozenges and footers. Hierarchy comes from size above 16 px, weight, colour and italics.

| Style                       | Token                     | Size     | Weight | Line height | Colour                    |
| --------------------------- | ------------------------- | -------- | ------ | ----------- | ------------------------- |
| Page title (H1)             | `--pf-font-size-h1`       | 32 px    | 600    | 1.25        | Brand                     |
| Section heading (H2)        | `--pf-font-size-h2`       | 24 px    | 600    | 1.25        | Brand                     |
| Sub-heading (H3), app name  | `--pf-font-size-h3`       | 18.67 px | 600    | 1.25        | Text                      |
| Eyebrow                     | `--pf-font-size-body`     | 16 px    | 600    | 1.5         | Brand, uppercase, 0.14 em |
| Body, labels, table text    | `--pf-font-size-body`     | 16 px    | 400    | 1.5         | Text or subtle            |
| Label, table header, button | `--pf-font-size-body`     | 16 px    | 600    | 1.5         | Text                      |
| Caption, "as of" line       | `--pf-font-size-body`     | 16 px    | 400 italic | 1.5     | Subtlest                  |
| Key figure                  | `--pf-font-size-figure`   | 37.33 px | 500 mono | 1.1       | Inverse on brand, or brand on quiet |

### 3.3 Rules

1. P-Codes, item codes, amounts and dates in tables use the mono family with tabular figures. Amounts are right-aligned, and their column header is right-aligned with them.
2. Running text is at most 40 em wide (`--pf-measure`). Short headings use `text-wrap: balance`.
3. Text marked `lang="hi"` uses Hind with line height 1.6.
4. Weights in use are 400, 500 (key figures only), 600 and 700 (danger lozenges and the classification word only).

## 4. Space

The scale is 8 px with a 4 px half step for gaps inside a control.

| Token              | Value | Typical use                                           |
| ------------------ | ----- | ----------------------------------------------------- |
| `--pf-space-050`   | 4 px  | Icon to label inside a lozenge; label to input        |
| `--pf-space-100`   | 8 px  | Table cell padding (vertical); filter chip gap         |
| `--pf-space-150`   | 12 px | Between buttons; table cell padding (horizontal)       |
| `--pf-space-200`   | 16 px | Inside cards, tiles, callouts; phone page margin       |
| `--pf-space-300`   | 24 px | Between cards; grid gutter; dialog padding             |
| `--pf-space-400`   | 32 px | Between sections; desktop page margin                  |
| `--pf-space-600`   | 48 px | Above a page footer                                    |
| `--pf-space-800`   | 64 px | Empty state padding                                    |

## 5. Shape and elevation

| Token                   | Value  | Use                                                   |
| ----------------------- | ------ | ----------------------------------------------------- |
| `--pf-radius-lozenge`   | 2 px   | Status lozenges                                       |
| `--pf-radius-control`   | 4 px   | Cards, tiles, buttons, inputs, callouts, toasts       |
| `--pf-radius-overlay`   | 8 px   | Dialogs, menus, panels                                |
| `--pf-radius-round`     | 999 px | Numbered steps, initials, markers only                |

Surfaces are separated by tint and 1 px hairlines. Only floating menus and dialogs take `--pf-elevation-shadow-overlay`. In dark mode the overlay shadow adds a Neutral 800 hairline, because a shadow alone does not read on Ink.

## 6. Sizes

| Token                     | Value   | Use                                                    |
| ------------------------- | ------- | ------------------------------------------------------ |
| `--pf-size-control`       | 40 px   | Minimum height of every button, input and tab          |
| `--pf-size-control-large` | 48 px   | Phone-first controls, the exam's answer buttons        |
| `--pf-size-icon`          | 24 px   | Icons alone, launcher tile icons                       |
| `--pf-size-icon-small`    | 20 px   | Icons inside buttons and table headers                 |
| `--pf-size-header`        | 64 px   | Common header height                                   |
| `--pf-size-logo`          | 120 px  | Minimum logo width                                     |
| `--pf-size-content-max`   | 1280 px | Content width                                          |
| `--pf-size-dialog`        | 560 px  | Standard dialog; `--pf-size-dialog-wide` is 800 px     |

## 7. Layout and breakpoints

| Range           | Columns | Margin | Gutter | Notes                                                        |
| --------------- | ------- | ------ | ------ | ------------------------------------------------------------ |
| Below 768 px    | 4       | 16 px  | 16 px  | Header sections fold into a menu; tables scroll in their frame |
| 768 to 1023 px  | 8       | 24 px  | 24 px  | Launcher tiles two across                                    |
| 1024 px and up  | 12      | 32 px  | 24 px  | Content up to 1280 px; launcher tiles three across            |

1. Only data grids scroll sideways, inside their own frame (`.pf-grid-frame`, focusable and labelled so the keyboard can scroll it). The page itself never scrolls sideways at 375 px.
2. The sticky header reserves its height with `scroll-padding-top`, so a focused control is never hidden under it.

## 8. Motion

| Token                            | Value   | Use                                          |
| -------------------------------- | ------- | -------------------------------------------- |
| `--pf-motion-duration-instant`   | 100 ms  | Press feedback                               |
| `--pf-motion-duration-short`     | 160 ms  | Hover, colour changes, menu close            |
| `--pf-motion-duration-medium`    | 240 ms  | Dialog and menu open                         |
| `--pf-motion-duration-long`      | 360 ms  | The longest movement allowed                 |
| `--pf-motion-ease-enter`         | cubic-bezier(0.2, 0, 0, 1) | Things arriving             |
| `--pf-motion-ease-exit`          | cubic-bezier(0.4, 0, 1, 1) | Things leaving              |
| `--pf-motion-ease-standard`      | cubic-bezier(0.2, 0, 0.2, 1) | State changes in place    |

1. Movement is under 400 ms and serves orientation only: a dialog or menu opening, a toast arriving. No entrance animation on page load, no scroll-triggered reveals, no looping movement.
2. Only `opacity` and `transform` are animated.
3. Under `prefers-reduced-motion: reduce` every animation and transition completes at once.

## 9. Layers

| Token           | Value | Use                         |
| --------------- | ----- | --------------------------- |
| `--pf-z-base`   | 0     | Page content                |
| `--pf-z-sticky` | 10    | Sticky table headers        |
| `--pf-z-header` | 20    | The common header           |
| `--pf-z-menu`   | 40    | Apps menu, person menu      |
| `--pf-z-scrim`  | 90    | Scrim for non-native overlays |
| `--pf-z-dialog` | 100   | Dialogs                     |
| `--pf-z-toast`  | 200   | Toasts, the skip link       |

A native `<dialog>` opened with `showModal()` sits in the top layer and needs no z-index.

## 10. Icons

1. One line icon set across all six apps, drawn on a 24 px grid with a 1.75 px stroke, round caps and joins, `fill: none` and `stroke: currentColor` (`.pf-icon`). The set is kept as an SVG sprite in `shared/web`.
2. An icon beside visible words is hidden from screen readers (`aria-hidden="true"`). An icon on its own inside a button gives the button an `aria-label` and a tooltip with the same words.
3. Icons inherit the colour of their text; they never carry a meaning that the words do not.
4. No emoji, glyph characters or icon fonts.

## 11. Charts

1. Series colours in this order: `--pf-chart-1` Green 700, `-2` Blue 600, `-3` Gold 300, `-4` Sky 500, `-5` Clay 600, `-6` Leaf 400, `-7` Green 900, `-8` Neutral 700. Six series at most.
2. The title states the finding with its figures. Bars start at zero. Series are labelled directly. Labels in mono at 16 px. Few gridlines, in `--pf-chart-grid`.
3. No pie charts and no 3D. A table when people need to look values up.
4. Inline SVG drawn by the page, with no chart library. `role="img"` and an `aria-label` that states the finding, with the data offered as a table beneath.
5. In dark mode a chart keeps its light series on a white panel (`--pf-chart-panel`), framed by a hairline.

<br>

INTERNAL
