# Design.md, the Perfact apps design system

| Control        | Value                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| Document       | PG/INT/IT-DSN-001                                                                                         |
| Revision       | v4.0, 23-Nov-26. Supersedes v3.0 of 20-Nov-26                                                             |
| Owner          | IT                                                                                                        |
| Basis          | Perfact Design Language 2.1 of 09-Oct-26; Design.md v3.0 (`docs/docs_v4_1/Design.md`)                     |
| Classification | INTERNAL                                                                                                  |

**Changes from v3.0.** The design system is now written out in full instead of being left to the design module. It has a complete semantic token set for both themes and for print (`tokens/pf-app-tokens.css`) and reference styles for every component (`tokens/pf-reference.css`), and a working specimen (`specimen.html`) that has been tested in light, dark, print and at phone width. New in this revision: the data grid's sorting rules, the dialog built on the native `<dialog>` element, the error summary, the print rules that force the light theme, the classification footer repeated on every printed page, motion and layer tokens, the status vocabulary for Assets, and how the Admin draft's sidebar becomes a category index inside the page. Sections 1 to 14 of v3.0 remain in force; this document arranges them into a system and fills the gaps found in testing on 23 November 2026.

## 1. How the documents fit together

| Document            | What it settles                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `Design.md`         | Authority, principles, tone zones, theme, logo, classification, voice. Start here                                 |
| `Foundations.md`    | Colour ramps and semantic tokens, type, space, shape, elevation, motion, layers, icons, breakpoints, charts       |
| `Components.md`     | Every component: anatomy, tokens, states, keyboard behaviour and words                                             |
| `Patterns.md`       | Page templates and recurring flows: header, data grid pages, forms, dialogs, empty and error states, theme, print |
| `Accessibility.md`  | The WCAG 2.1 AA requirements in testable form, and the checks a page passes before release                        |
| `Migration.md`      | How `app/assets/tokens.css` and the Admin draft's `style.css` move onto these tokens, token by token              |
| `tokens/`           | `pf-app-tokens.css` (semantic tokens) and `pf-reference.css` (reference component styles)                         |
| `specimen.html`     | One page built only from the two stylesheets, used to check a change before it reaches an app                     |

## 2. Authority

1. The Perfact Design Language 2.1 is the authority for colour, type, spacing, logo, accessibility, print and voice. Where this system disagrees with it, the design language wins and this system is corrected.
2. When `perfact-tokens.css` from `perfact-platform/shared/web` is synced into an app, its foundation values replace the `--pf-ramp-*` values in `pf-app-tokens.css`. The semantic names do not change, so no page needs editing.
3. App styles use semantic tokens only (`--pf-color-*`, `--pf-elevation-*`, `--pf-space-*`, `--pf-radius-*`, `--pf-font-*`, `--pf-motion-*`, `--pf-z-*`). A raw hex value, a ramp token or a pixel size outside the scale in an app stylesheet is a defect.
4. Every page is wrapped in the `.pf` class, and every reference style is scoped under it.
5. Any proposal to depart from this system is raised as a proposal to the IT Head with the screen, the reason and the contrast figures; it is not shipped and explained afterwards.

## 3. Principles for screens

1. **Lead with the answer.** The first thing on a screen is what the person came for: the register, the queue, the figure.
2. **Every number carries its unit and its source.** Data from another app carries its publication time. Nothing that could not be read is shown as zero.
3. **Never colour alone.** Every status carries a word; every chart series is labelled directly.
4. **One primary action per view.** The others are secondary or subtle buttons, or sit in a menu.
5. **Nothing decorative.** No gradients, glows, illustrations, glass effects or entrance animations. Tint and hairlines separate surfaces.
6. **The keyboard is a first-class input.** Everything a mouse can do, a keyboard can do, and the focus ring is always visible.
7. **Paper is a first-class output.** A page that is printed reads as a document: light, on A4, with its classification on every sheet.

## 4. Design direction

The system is a restrained, grid-based interface in the Swiss tradition: one sans-serif family, tabular figures, generous but dense spacing on an 8 px scale, flat surfaces separated by tint and hairlines, and Perfact Green as the one voice colour. It is built for people who use the same screens every day at work, often for long sessions, and who print what they need to file or sign. Density favours the data: tables show many rows at 16 px text, and space is spent on separation, not decoration.

## 5. Tone zones

1. **Zone B (advisory)** for the Intranet, BD, Projects and Assets: white ground, Green 700 as the voice, Green 100 cards and tiles, gold for one marker per page.
2. **Zone A (regulatory)** for MIS, Accounts and the money views in BD (commercials, billing, the money panel of the project page): white ground, ink text, Green 700 for headings and table headers only, quiet key figure tiles (`.pf-figure--quiet`), no gold.
3. The common header, the focus ring, the dialog and the classification footer are identical in both zones.

## 6. Theme

1. Light is the default and the only theme in print.
2. Dark mode is `data-theme="dark"` on `<html>`, set by a script in `<head>` before the page draws: the saved choice, otherwise the device setting (`specimen-theme.js` is the reference).
3. The person's menu offers Light, Dark and Match device. The choice is kept per app, because each app has its own address.
4. Dark values are designed, not inverted: Ink is the ground, Leaf 400 is the voice, Green 900 carries cards, and every pair is checked separately (Foundations, section 2.5).
5. Print always uses the light values, even when the screen is dark. `pf-app-tokens.css` enforces this; an app adds nothing.

## 7. Logo

1. The full-colour master SVG on light grounds; the white SVG on Green 700 and Green 900; never the full-colour logo on Green 700.
2. At least 120 px wide, top left in the common header, with clear space equal to the top bowl of the "P". Never redrawn, recoloured, stretched or given effects.
3. The PNG in `app/assets/perfact-logo.png` is withdrawn. The specimen shows an empty 120 px slot where the master SVG goes; no page draws its own version.

## 8. Classification

1. Each page shows its classification in a footer, and takes the highest class of anything it displays.
2. BD, Projects, Accounts and MIS pages are CONFIDENTIAL. Intranet and Assets pages are INTERNAL, except an Intranet page showing project data, which is CONFIDENTIAL. No app holds RESTRICTED data.
3. On screen the footer sits at the end of the page. In print it repeats at the foot of every sheet with the word, the app and the page title, and the page number appears at the bottom right (Patterns, section 8).
4. Excel downloads carry the same word in the print footer of every sheet.

## 9. Words on screen

1. Indian English, sentence case, conclusion first, plain words. No em dashes, emoji or exclamation marks.
2. Rupees with Indian grouping (₹3,42,500); lakh and crore in summaries; SI units with a space before the unit.
3. Dates in full in sentences (5 October 2026); dd-mmm-yy in tables, captions and "as of" lines (05-Oct-26); 24-hour times.
4. App names exactly as Intranet, BD, Projects, Accounts, Assets and MIS. Queue names exactly as "Handed over, not yet taken up" and "Achieved, not yet billed".
5. "EIA Coordinator", "General Coordinator", "Expert Appraisal Committee" and "out-of-scope" in full. "GC" means only the Governing Council; the General Coordinator's desk is the "Verification desk". EC means Environmental Clearance only. "PARIVESH" and "MoEFCC" as written here.
6. Buttons start with a verb and name the thing: "Save laptop", "Add user", "Mark as lost". Never "OK", "Submit" or "Proceed".
7. Messages say what happened and what to do next, and never blame the person: "The link is longer than 255 characters. Use Copy link in SharePoint and paste that instead."

<br>

INTERNAL
