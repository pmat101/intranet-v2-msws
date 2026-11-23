# docs_v5, the Perfact apps design system

Classification: INTERNAL

This folder holds the complete design system for the six Perfact apps (Intranet, BD, Projects, Accounts, Assets, MIS). It continues `docs/docs_v4_1/Design.md` v3.0 as revision v4.0 of PG/INT/IT-DSN-001 and adds the parts v3.0 left to the design module: the full token set, reference component styles, page patterns, testable accessibility rules and a migration map for the two stylesheets in this repository.

## Contents

| File                       | What it is                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `Design.md`                | Start here: authority, principles, direction, tone zones, theme, logo, classification, words |
| `Foundations.md`           | Colour, type, space, shape, sizes, layout, motion, layers, icons, charts            |
| `Components.md`            | Every component with tokens, states, keyboard behaviour and words                  |
| `Patterns.md`              | Page skeleton and templates, forms, states, navigation, theme, print, downloads, phones |
| `Accessibility.md`         | WCAG 2.1 AA requirements and the release checks                                   |
| `Migration.md`             | Old token to new token for `app/assets/tokens.css` and the Admin draft             |
| `tokens/pf-app-tokens.css` | Semantic tokens: ramps, light, dark and print                                      |
| `tokens/pf-reference.css`  | Reference component styles, scoped under `.pf`                                     |
| `specimen.html`            | A working page built only from the two stylesheets (with `specimen.css`, `specimen.js`, `specimen-theme.js`) |

To view the specimen, serve this folder (`python3 -m http.server 3078` from `docs/docs_v5`) and open `http://localhost:3078/specimen.html`.

## Status

Review status: prepared on 23 November 2026, not yet reviewed by the IT Head.

### Colour values on record and interim values

The design language source (`perfact-tokens.css`, `PERFACT_DESIGN_SYSTEM.md`) is not in this repository. The ramp values in `pf-app-tokens.css` are therefore of two kinds.

| Kind | Values |
| ---- | ------ |
| On record in earlier Design.md revisions | Ink #112A1E, Green 700 #0B7743, Neutral 900 #3A413E, Neutral 700 #69726E, Leaf 400 #67C879, Blue 600 #3671C0, Gold 300 #FFCA37 (recorded as "Gold") |
| Interim, chosen for this package | Green 100, 200, 900; Neutral 100, 300, 500, 800, 1000; Gold 100, 700, 900; Red 100, 300, 700, 900; Blue 100, 700, 900; Sky 400, 500; Clay 600; the four hover values and the dark brand-subtle value |

The interim values were chosen to keep the design language's ramp names and to pass WCAG AA in both themes (Foundations, section 2.6). Red 700 #B42318 is carried over from the Admin draft. When `perfact-tokens.css` is synced (P5.4), its values replace the `--pf-ramp-*` block and the contrast table in Foundations 2.6 is measured again. Two values were moved during checking: Green 100 from #E4F2E9 to #EAF5EE and Neutral 100 from #F2F4F3 to #F5F7F6. Even then Neutral 700 caption text on Green 100 measures 4.44:1, so captions on Green 100 use subtle text.

### Additions beyond Design.md v3.0, for the IT Head's decision

1. The category index for Assets' 33 registers, as a column inside the page rather than in the header (Components, section 8.2).
2. Sort direction shown by words ("A to Z", "oldest first") as the reading of v3.0's "sort shown by a word" (Components, section 6.1).
3. Motion and layer tokens, and the 40 em measure as a token.
4. The print footer as a fixed element repeated on every sheet, with the page number from the `@page` margin box in Chromium-based browsers only. Safari and Firefox print the classification footer but not the page number.
5. A floating "Add" button on phones (Patterns, section 10.4).

### Checks run on 23 November 2026

The specimen was tested with Playwright in Chromium, served from this folder.

| Check | Result |
| ----- | ------ |
| Text contrast, light and dark | No text node below its WCAG AA threshold |
| Focus rings, light and dark | 21 Tab stops each; every one shows a ring (Blue 600 or Sky 400, white inside the table header) |
| Sorting | Value, Warranty ends, Assigned to and ID sort correctly by mouse and keyboard; `aria-sort`, caption and live announcement match |
| Dialog | Focus starts in the first field and stays in the dialog or browser controls; Escape, Close and the backdrop close it; focus returns to "Add laptop"; a failed submit focuses the error summary and marks the field invalid |
| Print from dark mode | Light colours on white; header hidden; classification footer present |
| Print, 50-row grid | Four A4 sheets (595 × 842 pt), header row repeated, classification footer and "Page n of 4" on each |
| Phone, 375 px | No sideways scroll |
| Console | No errors, no failed requests |

Not yet checked: Safari and Firefox print output, reduced-motion emulation, and screen readers (VoiceOver, NVDA). The fonts were not installed on the test machine, so the specimen rendered in the system fallback rather than Fira Sans.

### How this package was made

It started from the `ui-ux-pro-max` design system generator (query: enterprise internal intranet dashboard, dense, low motion, low variance). Its style recommendation (Swiss minimalism, flat, grid-based, high contrast) and its type recommendation (Fira Sans) agree with the design language and were kept. Its navy and amber palette, its marketing "Enterprise Gateway" page pattern, its Fira Code headings, its Google Fonts import and its GSAP scroll reveal were set aside, because the design language requires Perfact Green, sans-serif headings, self-hosted fonts and no entrance motion. The skill's guidance on focus rings, error summaries, focus not obscured, sortable tables and reduced motion is built into Components, Patterns and Accessibility.

Classification: INTERNAL
