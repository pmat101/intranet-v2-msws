# Design.md, how the portal applies the Perfact design language

| Control        | Value                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------- |
| Document       | PG/INT/IT-DSN-001                                                                           |
| Revision       | v1.0, 27-Oct-26. Supersedes PG/BD/IT-DSN-001 v0.3 of 12-Oct-26                              |
| Owner          | IT                                                                                          |
| Approver       | CSO                                                                                         |
| Basis          | Perfact Design Language 2.1 of 09-Oct-26 (`PERFACT_DESIGN_SYSTEM.md`, `perfact-tokens.css`) |
| Classification | INTERNAL                                                                                    |

**Changes from v0.3.** The portal adopts the design language 2.1 for every section, replacing the BD app's amber-on-pine identity. This document records how the portal applies it, and defines the screen components the design language leaves open, built only from its tokens.

## 1. Authority

1. The design language 2.1 is the authority for colour, type, spacing, logo, accessibility, print and voice. Where this document and the design language disagree, the design language wins and this document is corrected.
2. `app/assets/perfact-tokens.css` is copied unchanged from the design language package. Portal components live in `app/assets/app.css` and use **semantic tokens only** (`--pf-color-*`, `--pf-space-*`, `--pf-radius-*`), never raw hex values or the foundation ramps.
3. Intranet pages sit in tone zone B (advisory): white ground, Green 700 as the voice, one accent. Dashboards and MIS sit in tone zone A (regulatory): white ground, ink text, Green 700 for headings and table headers, gold for one marker at most.
4. The portal wraps every page in the design language's `.pf` class, which carries its base font, colour, links and focus ring.

## 2. Principles for screens

1. Lead with the answer: the first thing on a screen is what the person came for.
2. Every number carries its unit and, where it matters, its source and date.
3. Never colour alone: every status carries a word or a symbol.
4. One primary action per view.
5. Nothing decorative that does not help someone measure, understand or trust what they see.

## 3. Colour

| Use                              | Token                                                            | Light               | Dark             |
| -------------------------------- | ---------------------------------------------------------------- | ------------------- | ---------------- |
| Default text                     | `--pf-color-text`                                                | Ink #112A1E         | White            |
| Body text in long pages          | `--pf-color-text-subtle`                                         | Neutral 900 #3A413E | Green 100        |
| Captions, metadata, footers      | `--pf-color-text-subtlest`                                       | Neutral 700 #69726E | Neutral 300      |
| Headings H1, H2, eyebrows, links | `--pf-color-text-brand`, `--pf-color-link`                       | Green 700 #0B7743   | Leaf 400 #67C879 |
| Page ground                      | `--pf-elevation-surface`                                         | White               | Ink              |
| Quiet panels, wells              | `--pf-color-background-neutral`, `--pf-elevation-surface-sunken` | Neutral 100         | Neutral 1000     |
| Cards, table bands               | `--pf-color-background-brand-subtlest`                           | Green 100           | Green 900        |
| Primary buttons, key figures     | `--pf-color-background-brand-bold`                               | Green 700           | Leaf 400         |
| Hairlines                        | `--pf-color-border`                                              | Neutral 300         | Neutral 800      |
| Control borders                  | `--pf-color-border-bold`                                         | Neutral 700         | Neutral 500      |
| Focus ring                       | `--pf-color-border-focused`                                      | Blue 600 #3671C0    | Sky 400          |

**Status.** Success is Green 700 on Green 100 with the word ("Within limit", "Done", "Verified"); warning is Gold 700 on Gold 100 with "Caution" or a triangle; danger is Red 700 on Red 100 with "Exceeds", "Overdue" or "Critical" in bold; information is Blue 700 on Blue 100 with "Note"; neutral is Neutral 900 on Neutral 100 with a label. Red is for status only, never decoration.

**Rules.**

1. Gold 300 is the single accent: markers, one highlight per page. It is never text and never under white text.
2. Never tint by opacity; use the ramp step instead.
3. Company colours appear only on content about that one company; the portal itself is Perfact Green.
4. P13 team colours appear only as a small swatch beside the team name, always with the name.

## 4. Typography

1. **Families.** `--pf-font-family-sans` (Fira Sans, then Hind for Devanagari, then Aptos), `--pf-font-family-mono` (Fira Mono, then Aptos Mono) and `--pf-font-family-dense` (Fira Sans Condensed, for wide tables). The Fira and Hind WOFF2 files are self-hosted in `app/assets/fonts/` with their licences. If the corporate typeface decision keeps Aptos, the `@font-face` rules are removed and every stack falls through to Aptos with no other change.
2. **Floor.** Nothing on screen is smaller than 16 px, including labels, table headers, captions, badges and footers. Hierarchy comes from weight, colour and italics, never from a smaller size.
3. **Scale for screens.**

| Style                    | Size                              | Weight | Colour                              |
| ------------------------ | --------------------------------- | ------ | ----------------------------------- |
| Page title (H1)          | 32 px                             | 600    | Brand                               |
| Section heading (H2)     | 24 px                             | 600    | Brand                               |
| Sub-heading (H3)         | 18.67 px                          | 600    | Text                                |
| Eyebrow                  | 16 px, uppercase, 0.14em tracking | 600    | Brand                               |
| Lead                     | 18.67 px                          | 400    | Subtle                              |
| Body, labels, table text | 16 px, line height 1.5            | 400    | Text or subtle                      |
| Caption                  | 16 px italic                      | 400    | Subtlest                            |
| Key figure               | 37.33 px mono                     | 500    | Inverse on brand, or brand on quiet |

4. **Numbers.** Number columns, P-Codes, codes, amounts and dates in tables use the mono family with tabular figures, right-aligned for amounts.
5. **Line length.** Running text is at most 40 em wide.
6. **Hindi.** Text marked `lang="hi"` uses Hind with line height 1.6.

## 5. Space, shape and layout

1. **Spacing** follows the 8 px scale: `--pf-space-100` (8) inside table cells, `--pf-space-150` (12) between buttons and in cells horizontally, `--pf-space-200` (16) in cards, `--pf-space-300` (24) between cards, `--pf-space-400` (32) between sections.
2. **Radius.** 2 px for lozenges, 4 px for cards, buttons, inputs and tiles, 8 px for dialogs and panels, round only for numbered steps, initials and markers.
3. **Elevation.** Surfaces are separated by tint and hairlines. Only menus and dialogs that float over content take `--pf-elevation-shadow-overlay`.
4. **Layout.** Content up to 1280 px wide with 32 px margins, on 12 columns with 24 px gutters, collapsing to 4 columns below 768 px. On phones the side margins are 16 px and nothing scrolls sideways except data tables, inside their own frame.

## 6. Components

### 6.1 From the design language

Used as specified: title block (`.pf-title-block`), key figure tile (`.pf-kpi`, and `--quiet`), card (`.pf-card`), numbered step (`.pf-step`), timeline (`.pf-timeline`), status lozenge (`.pf-lozenge` with its five variants), callout (`.pf-callout`), data table (`.pf-table`, caption above, Green 700 header with white text, Green 100 bands on even rows), button (`.pf-button`, `--primary`, `--subtle`), links and the focus ring, and the classification footer (`.pf-footer`).

### 6.2 Defined for the portal, from the design language's tokens

| Component                         | Specification                                                                                                                                                                                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Top bar                           | Surface ground with a 1 px bottom hairline; logo at 120 px wide on the left; section links as subtle buttons, the current one in brand text with a 2 px Green 700 underline; search, My work, theme choice and the person's photo on the right. On phones the sections fold into a menu |
| Tabs                              | Text buttons on a hairline; the selected tab in brand text with a 2 px Green 700 underline; the count beside a tab in the same size, in subtlest text                                                                                                                                   |
| Text input, select, text area     | 16 px text, 40 px minimum height, padding 8 px 12 px, 1 px `--pf-color-border-bold`, radius 4 px, surface ground; focus shows the focus ring; disabled uses Neutral 400 border and subtlest text                                                                                        |
| Label and help                    | Label above the field, 16 px weight 600; a required field carries the word "required" in subtlest text, not an asterisk alone; help text below in subtlest                                                                                                                              |
| Field error                       | Red 700 text below the field starting "Error:", with the field border in Red 700; the list of all problems sits in a danger callout at the top of the form, each linked to its field                                                                                                    |
| Checkbox and radio                | Native controls at 20 px with `accent-color` Green 700, labels clickable                                                                                                                                                                                                                |
| Secondary and destructive actions | Secondary is the outlined `.pf-button`. A destructive action is an outlined button in Red 700 text that opens a confirmation dialog naming what will happen; it is never the primary button                                                                                             |
| Dialog                            | Radius 8 px, overlay shadow, surface ground; behind it a scrim of Ink at 50 per cent, the one use of transparency, since the page beneath must stay visible; title as H3; actions bottom right, primary last; Escape and the close button both cancel                                   |
| Toast                             | Bottom centre, Ink ground with white text in light theme, radius 4 px, one line with the outcome ("Saved. Reference FRM-000124"); disappears after 6 seconds, never carries the only copy of an error                                                                                   |
| Empty state                       | A sentence saying what will appear here and how to add the first item, with that action as a button                                                                                                                                                                                     |
| Loading                           | A one-line status ("Loading projects") in subtlest text; tables show their header at once; no spinners that hide content already loaded                                                                                                                                                 |
| Data grid                         | `.pf-table` with a sticky header, sort by clicking a header (shown by a word, "ascending"), row click opens the record; filters above as selects and a search input                                                                                                                     |
| Stage ribbon                      | The BD eight steps and the Projects stages use `.pf-step`: done steps on Green 700 with white numerals, the current step outlined in Green 700, future steps Neutral 300; each step has its name beneath                                                                                |
| QR label                          | Black on white only, with the item code in mono beneath and the classification word; three sizes as in the Inventory draft                                                                                                                                                              |

## 7. Theme

1. Light is the default and the only theme in print.
2. Dark mode follows the design language's mechanism, `data-theme="dark"` on the `<html>` element. `app/lib/theme.js` sets it before the page draws: the person's saved choice if there is one, otherwise their device setting.
3. The choice (Light, Dark, Match device) sits in the person's menu and is kept in the browser.
4. Charts keep their light-theme series colours in dark mode and draw on a raised panel.

## 8. Logo

1. The full-colour master SVG on light grounds; the white SVG on Green 700 and Green 900. The full-colour logo never sits on Green 700.
2. At least 120 px wide on screen, top left in the top bar, with clear space equal to the height of the top bowl of the "P".
3. Never redrawn, recoloured, stretched, outlined or given effects. The withdrawn PNG (`app/assets/perfact-logo.png`) is removed.
4. Below 120 px the design language calls for the small-size mark, which has not been drawn. Until it is, the master SVG serves as the favicon and appears nowhere else below 120 px.

## 9. Accessibility

1. WCAG 2.1 AA: 4.5:1 for text, 3:1 for large text, icons and control borders, checked for every pair in both themes.
2. Every control is reachable and usable by keyboard, with the visible focus ring.
3. Every image has alt text; decorative images are hidden from screen readers.
4. Charts carry `role="img"` and a label stating the finding, and every chart offers its data as a table.
5. Controls are at least 40 px tall.
6. Movement stops when the device asks for reduced motion.

## 10. Motion

Interface movement is under 400 ms and serves orientation only: a dialog opening, a panel expanding. The homepage hero animation stops under reduced motion. Nothing loops behind content a person is reading.

## 11. Print

1. A4 portrait, 20 mm margins, light theme, navigation and buttons hidden.
2. The classification footer on every printed page: the classification word, the page title and the page number.
3. Tables repeat their header on each page and avoid breaking inside a row.

## 12. Classification on screen

Each section shows its classification in the footer of every page: INTERNAL for Home, Forms and Inventory; CONFIDENTIAL for BD, Projects, Accounts and MIS, since project names, numbers and money are confidential.

## 13. Charts

1. Series colours in the design language's order: Green 700, Blue 600, Gold 300, Sky 500, Clay 600, Leaf 400, Green 900, Neutral 600; six series at most, eight in an exception.
2. The title states the finding with its figures. Bars start at zero. Series are labelled directly.
3. Axis and value labels in the mono family at 16 px. Gridlines few, in Neutral 300.
4. No pie charts and no 3D. A table when people need to look values up.
5. Charts are inline SVG drawn by the page, with no chart library.

## 14. Words on screen

1. Indian English, sentence case, conclusion first, plain words.
2. No em dashes, no emoji, no exclamation marks, none of the banned words (robust, comprehensive, leverage, seamless, pivotal, holistic, cutting-edge, delve, world-class).
3. Rupees with Indian grouping; lakh and crore; SI units with a space before the unit.
4. Dates in full in sentences (5 October 2026) and dd-mmm-yy in tables and lists (05-Oct-26); 24-hour times.
5. "EIA Coordinator" in full. "GC" means the Governing Council; the P13 role is always "General Coordinator" in full. The committee that appraises projects is the "Expert Appraisal Committee" in full. "PARIVESH" and "MoEFCC" as written here.
6. Messages say what happened and what to do next: "The link is longer than 255 characters. Use Copy link in SharePoint and paste that instead."

## 15. Moving the current pages onto the design language

| Item               | Today                                         | Change to                                                |
| ------------------ | --------------------------------------------- | -------------------------------------------------------- |
| Tokens             | `app/assets/tokens.css` with flat names       | `perfact-tokens.css` and `app.css`; `tokens.css` removed |
| Primary action     | Amber #f27b21 with white text (2.75:1, fails) | Green 700 with white text                                |
| Headings and links | Pine #0e3a2c                                  | Green 700                                                |
| Text sizes         | Many at 10.6 to 15 px                         | 16 px floor                                              |
| Status chips       | Outlined pills at 11 px                       | Lozenges with words                                      |
| Cards and dialogs  | 14 px corners, borders on every panel         | 4 px and 8 px; tint and hairlines                        |
| Header band        | Gradient                                      | Flat surface top bar                                     |
| Focus              | No visible focus style                        | The focus ring on every control                          |
| Input borders      | 1.26:1 against white                          | Neutral 700 control border                               |
| Dark mode          | Follows the device only                       | `data-theme`, device by default, person's choice kept    |
| Print              | None                                          | A4 rules and classification footer                       |
| Logo               | Withdrawn PNG at 59 px                        | Master SVG at 120 px                                     |
