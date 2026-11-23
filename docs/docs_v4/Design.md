# Design.md, how the apps apply the Perfact design language

| Control        | Value                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------- |
| Document       | PG/INT/IT-DSN-001                                                                                             |
| Revision       | v3.0, 20-Nov-26. Supersedes v2.1 of 04-Nov-26                                                                 |
| Owner          | IT                                                                                                            |
| Approver       | IT Head; COO for scope                                                                                        |
| Basis          | Perfact Design Language 2.1 of 09-Oct-26, design module v2 (`PERFACT_DESIGN_SYSTEM.md`, `perfact-tokens.css`) |
| Classification | INTERNAL                                                                                                      |

**Changes from v2.1.** The shared web code now lives in the `perfact-platform` repository and is copied into each app's `web/shared/` at a pinned version by `sync-shared.sh`, in place of `build-app.js` (section 1). Tokens, fonts, logo and `app.css` arrive in P5.4, so Assets, built before the Intranet's homepage, uses the design language from its first screen; the common header follows in P3.2 (section 15). BD's new screens for work orders, renewals, follow-ups and stall flags are built from the existing components, with three rows added to section 6.2.

**Changes from v2.0.** The induction exam is the Intranet's first screen and goes live before the tokens and common header exist (P3.1). It keeps the COO's own styling until then, moved into a stylesheet file so the Content Security Policy can be enforced, and takes the tokens and header in P3 (section 15).

**Changes from v1.0.** The design language now applies to six separate apps instead of one portal. Tokens, fonts, logo files, the components stylesheet and a common header live once in `shared/web` and are copied into each app when it is built, so every app looks and behaves the same. This revision adds the common header with the app's name and an Apps menu, the launcher tiles, the "as of" line and the notice for another app's data being unavailable, and sets tone zones per app: zone B for the Intranet, BD, Projects and Assets, zone A for MIS, Accounts and every money view.

## 1. Authority

1. The design language 2.1 is the authority for colour, type, spacing, logo, accessibility, print and voice. Where this document disagrees, the design language wins and this document is corrected.
2. `shared/web` holds `perfact-tokens.css`, copied unchanged from the design module, the Fira and Hind fonts, the logo files, the components stylesheet `app.css` and the common header. They live in `perfact-platform/shared/web/`; `sync-shared.sh` copies them into each app's `web/shared/` at the version pinned in its `shared.lock`, and the app's workflow fails if a synced file was edited by hand.
3. Each app's own styles use **semantic tokens only** (`--pf-color-*`, `--pf-space-*`, `--pf-radius-*`, `--pf-font-*`), never raw hex values or the foundation ramps.
4. Every page is wrapped in the `.pf` class.

## 2. Principles for screens

1. Lead with the answer: the first thing on a screen is what the person came for.
2. Every number carries its unit and, where it matters, its source and date; data from another app carries its publication time.
3. Never colour alone: every status carries a word or a symbol.
4. One primary action per view.
5. Nothing decorative that does not help someone measure, understand or trust what they see.

## 3. Colour

| Use                                | Token                                      | Light             | Dark         |
| ---------------------------------- | ------------------------------------------ | ----------------- | ------------ |
| Default text                       | `--pf-color-text`                          | Ink #112A1E       | White        |
| Body text in long pages            | `--pf-color-text-subtle`                   | Neutral 900       | Green 100    |
| Captions, footers, "as of" lines   | `--pf-color-text-subtlest`                 | Neutral 700       | Neutral 300  |
| Headings H1, H2, eyebrows, links   | `--pf-color-text-brand`, `--pf-color-link` | Green 700 #0B7743 | Leaf 400     |
| Page ground                        | `--pf-elevation-surface`                   | White             | Ink          |
| Quiet panels, wells                | `--pf-color-background-neutral`            | Neutral 100       | Neutral 1000 |
| Cards, launcher tiles, table bands | `--pf-color-background-brand-subtlest`     | Green 100         | Green 900    |
| Primary buttons, key figures       | `--pf-color-background-brand-bold`         | Green 700         | Leaf 400     |
| Hairlines                          | `--pf-color-border`                        | Neutral 300       | Neutral 800  |
| Control borders                    | `--pf-color-border-bold`                   | Neutral 700       | Neutral 500  |
| Focus ring                         | `--pf-color-border-focused`                | Blue 600          | Sky 400      |

**Status.** Success is Green 700 on Green 100 with the word ("Done", "Verified"); warning is Gold 700 on Gold 100 with "Caution"; danger is Red 700 on Red 100 with "Overdue" or "Critical" in bold; information is Blue 700 on Blue 100 with "Note"; neutral is Neutral 900 on Neutral 100, used for Lost, Closed and Cancelled. Red is for status only.

1. Gold 300 is the single accent, one highlight per page, never text and never under white text.
2. Never tint by opacity; use the ramp step.
3. Every app is Perfact Green. Apps are told apart by their name in the header, never by a colour of their own.
4. Company colours appear only on content about that one company; P13 team colours only as a small swatch beside the team name.

## 4. Typography

1. **Families.** `--pf-font-family-sans` (Fira Sans, then Hind, then Aptos), `--pf-font-family-mono` (Fira Mono, then Aptos Mono) and `--pf-font-family-dense` (Fira Sans Condensed, for wide tables). The WOFF2 files are self-hosted from `shared/web` with their licences; no page loads fonts from an outside host.
2. **The typeface decision.** Aptos or Fira is open with the COO and the Governing Council. Either answer needs no rework: if Aptos is kept, the `@font-face` rules are removed and every stack falls through to Aptos.
3. **Floor.** Nothing on screen is smaller than 16 px, including labels, table headers, captions, badges and footers. Hierarchy comes from weight, colour and italics.
4. **Scale.**

| Style                                    | Size                               | Weight | Colour                              |
| ---------------------------------------- | ---------------------------------- | ------ | ----------------------------------- |
| Page title (H1)                          | 32 px                              | 600    | Brand                               |
| Section heading (H2)                     | 24 px                              | 600    | Brand                               |
| Sub-heading (H3), app name in the header | 18.67 px                           | 600    | Text                                |
| Eyebrow                                  | 16 px, uppercase, 0.14 em tracking | 600    | Brand                               |
| Body, labels, table text                 | 16 px, line height 1.5             | 400    | Text or subtle                      |
| Caption, "as of" line                    | 16 px italic                       | 400    | Subtlest                            |
| Key figure                               | 37.33 px mono                      | 500    | Inverse on brand, or brand on quiet |

5. **Numbers.** P-Codes, item codes, amounts and dates in tables use the mono family with tabular figures; amounts right-aligned.
6. Running text is at most 40 em wide. Text marked `lang="hi"` uses Hind with line height 1.6.

## 5. Space, shape and layout

1. **Spacing** on the 8 px scale: 8 px inside table cells, 12 px between buttons, 16 px in cards and tiles, 24 px between cards, 32 px between sections.
2. **Radius.** 2 px lozenges; 4 px cards, tiles, buttons and inputs; 8 px dialogs, menus and panels; round only for steps, initials and markers.
3. **Elevation.** Surfaces are separated by tint and hairlines. Only floating menus and dialogs, such as the Apps menu, take `--pf-elevation-shadow-overlay`.
4. **Layout.** Up to 1280 px wide with 32 px margins, 12 columns and 24 px gutters, collapsing to 4 columns below 768 px. Phones use 16 px margins, and only data tables scroll sideways, inside their own frame.

## 6. Components

### 6.1 From the design language

Used as specified: title block, key figure tile (and its quiet form), card, numbered step, timeline, status lozenge, callout, people card (for the directory), data table (caption above, Green 700 header, Green 100 bands), button (primary, secondary, subtle), the focus ring, and the classification footer.

### 6.2 Defined for the apps, from the tokens

| Component               | Specification                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Common header           | The same in all six apps. Surface ground, 1 px bottom hairline. Left: the logo at 120 px with its clear space, linking to the Intranet; a 1 px Neutral 300 rule; the app's name (Intranet, BD, Projects, Accounts, Assets or MIS) as an H3. The name is header text outside the logo's clear space, not a company lockup. Then the app's sections as subtle buttons, the current one in brand text with a 2 px Green 700 underline. Right: the Apps button, search and My work (Intranet only), and the person's photo or initials opening their menu (theme, sign out). On phones the sections fold into a menu; logo, name and Apps stay |
| Apps menu               | A subtle button with a 24 px grid icon and the word "Apps", opening a menu (8 px radius, overlay shadow) that lists the Intranet, then the other apps the person may open in the order BD, Projects, Accounts, Assets, MIS, each with its address beneath in subtlest text. The current app is marked "You are here". Arrow keys move, Enter opens, Escape closes and returns focus                                                                                                                                                                                                                                                        |
| Launcher tile           | A card used as one link: Green 100 panel, 4 px radius, 16 px padding, a 24 px line icon in Green 700 in place of the gold dot, the app's name as H3 and one sentence on its purpose. No counts, no colour of its own. Three across, two on tablets, one on phones; only apps the person may open                                                                                                                                                                                                                                                                                                                                           |
| "As of" line            | A caption under the title of any panel built from another app's data: "From Projects, as of 03-Nov-26 02:15". MIS shows one line in its page header for the oldest time used                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Data unavailable notice | An information callout in the affected panel: "Delivery status from Projects could not be read just now. The rest of this page is current." with a subtle "Try again" button. Nothing is shown as zero in its place                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Queue panel             | A data grid headed by the queue's name ("Handed over, not yet taken up", "Achieved, not yet billed") with its count in subtlest text; each row shows the date sent, and a row waiting longer than the nightly check allows carries a warning lozenge with the working days waited                                                                                                                                                                                                                                                                                                                                                          |
| Refused page            | Title block "You do not have access to Accounts" (with the app's name), one sentence saying access is requested from the IT Head, and a primary button back to the Intranet                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Tabs                    | Text buttons on a hairline; the selected tab in brand text with a 2 px Green 700 underline; counts in subtlest text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Inputs                  | 16 px text, 40 px minimum height, 1 px control border, 4 px radius; the focus ring on focus. Label above in weight 600; "required" written in subtlest text; help below                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Field error             | Red 700 text below the field starting "Error:", border in Red 700; all problems listed in a danger callout at the top, each linked to its field                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Destructive action      | Mark as lost or Mark as cancelled: an outlined button in Red 700 text opening a confirmation dialog that names what will happen; never the primary button                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Dialog                  | 8 px radius, overlay shadow, an Ink scrim at 50 per cent (the one use of transparency); actions bottom right, primary last; Escape cancels                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Toast                   | Bottom centre, Ink ground, white text, one line with the outcome ("Saved. Reference FRM-000124"), gone after 6 seconds; never the only copy of an error                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Empty state and loading | A sentence on what will appear and how to add the first item; loading as a one-line status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Data grid               | Data table with a sticky header, sort by header (shown by a word), row click opens the record, filters above                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Stage ribbon            | BD's eight steps and the Projects stages as numbered steps: done on Green 700, current outlined, future Neutral 300, each named beneath                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| QR label                | Black on white, item code in mono beneath, the classification word; three sizes as in the Admin draft                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Work order card         | On BD's project page, one card per work order, headed by its ID in mono and its kind ("PE27nnnn-W02, Additional"), with value (only for those who may see money), work order date, cover end and renewal status, and its milestones as a data table beneath. Renewal status is a lozenge with words: Not due (neutral), Due (warning), Quoted (information), Renewed (success), Not renewing (neutral)                                                                                                                                                                                                                                     |
| Stall flag              | A warning lozenge with the days ("Stalled 18 days") on the work list row and the dashboard, never colour alone; gone once the stage moves                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Follow-up entry         | A timeline item: date, channel and owner in subtlest text, what was discussed as body text, the next date as a caption; an overdue next date carries a warning lozenge                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

## 7. Tone zones

1. **Zone B (advisory)** for the Intranet, BD, Projects and Assets: white ground, Green 700 as the voice, Green 100 cards and tiles, one accent per page.
2. **Zone A (regulatory)** for MIS, Accounts and the money views in BD (commercials, billing, the money panel of the project page): white ground, ink text, Green 700 for headings and table headers only, quiet key figure tiles, gold for one marker at most.
3. The common header is the same in both zones.

## 8. Theme

1. Light is the default and the only theme in print.
2. Dark mode uses `data-theme="dark"` on the `<html>` element, set by a script in `shared/web` before the page draws: the saved choice, otherwise the device setting.
3. The choice (Light, Dark, Match device) sits in the person's menu. Because each app has its own address, the choice is kept per app; the device setting applies until one is made.
4. Charts keep their light-theme series colours in dark mode, on a raised panel.

## 9. Logo

1. Full-colour master SVG on light grounds; white SVG on Green 700 and Green 900; never the full-colour logo on Green 700.
2. At least 120 px wide, top left in the common header, with clear space equal to the top bowl of the "P"; never redrawn, recoloured, stretched or given effects.
3. The withdrawn PNG is removed from every app. The small-size mark is not yet drawn; until it is, the master SVG serves as each app's favicon and appears nowhere else below 120 px.

## 10. Accessibility

1. WCAG 2.1 AA: 4.5:1 for text, 3:1 for large text, icons and control borders, in both themes.
2. Every control works by keyboard with a visible focus ring, including the Apps menu and launcher tiles.
3. Every image has alt text; the logo's reads "Perfact Intranet home". Decorative images are hidden from screen readers.
4. Charts carry `role="img"` and a label stating the finding, with the data offered as a table.
5. Controls are at least 40 px tall; movement stops under reduced motion.

## 11. Motion and print

1. Interface movement is under 400 ms and serves orientation only: a dialog or the Apps menu opening. The homepage hero and any entrance movement stop under reduced motion.
2. Print is A4 portrait, 20 mm margins, light theme, with header and buttons hidden; tables repeat their header and do not break inside a row.
3. Every printed page carries the classification footer (word, app and page title, page number), and printed panels keep their "as of" line.

## 12. Classification on screen

Each page shows its classification in the footer and takes the highest class of anything it displays. BD, Projects, Accounts and MIS are CONFIDENTIAL. The Intranet and Assets are INTERNAL, except an Intranet page showing project data, such as search results or My work listing projects, which is CONFIDENTIAL.

## 13. Charts

1. Series colours in the design language's order: Green 700, Blue 600, Gold 300, Sky 500, Clay 600, Leaf 400, Green 900, Neutral 600; six series at most.
2. The title states the finding with its figures; bars start at zero; series are labelled directly; labels in mono at 16 px; few gridlines in Neutral 300.
3. No pie charts and no 3D; a table when people need to look values up.
4. Inline SVG drawn by the page, with no chart library. MIS charts follow zone A and state their "as of" time.

## 14. Words on screen

1. Indian English, sentence case, conclusion first, plain words; no em dashes, emoji, exclamation marks or the design language's banned words.
2. Rupees with Indian grouping; lakh and crore; SI units with a space before the unit.
3. Dates in full in sentences (5 October 2026), dd-mmm-yy in tables and "as of" lines (05-Oct-26); 24-hour times.
4. App names exactly as Intranet, BD, Projects, Accounts, Assets and MIS; queue names exactly as "Handed over, not yet taken up" and "Achieved, not yet billed".
5. "EIA Coordinator", "General Coordinator", "Expert Appraisal Committee" and "out-of-scope" in full; "GC" means only the Governing Council; the General Coordinator's desk is the "Verification desk". "PARIVESH" and "MoEFCC" as written here.
6. Messages say what happened and what to do next: "The link is longer than 255 characters. Use Copy link in SharePoint and paste that instead."

## 15. Moving the current pages onto the design language

| Item                   | Today                                                                                                                                                                          | Change to                                                                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BD tokens              | `app/assets/tokens.css` with flat names; amber primary #f27b21 (2.75:1 with white, fails); pine headings                                                                       | Tokens and `app.css` from `shared/web`; Green 700 primary and headings                                                                                                                                                       |
| BD text and shapes     | Text at 10.6 to 15 px; 11 px outlined chips; 14 px corners                                                                                                                     | 16 px floor; lozenges with words; 4 px and 8 px radius                                                                                                                                                                       |
| BD header              | Gradient band; `lib/navigation.js` adds a "PERFACT" text link                                                                                                                  | The common header                                                                                                                                                                                                            |
| Focus and inputs       | No visible focus; input borders at 1.26:1                                                                                                                                      | Focus ring; Neutral 700 control border                                                                                                                                                                                       |
| Dark mode, print       | Device only; no print rules                                                                                                                                                    | `data-theme` with the person's choice; A4 rules and footer                                                                                                                                                                   |
| Logo                   | Withdrawn PNG at 59 px                                                                                                                                                         | Master SVG at 120 px                                                                                                                                                                                                         |
| Intranet top bar draft | Links shown to everyone, including MIS, and placeholder links                                                                                                                  | The common header; other apps only in the Apps menu, for those who may open them                                                                                                                                             |
| Homepage draft v2      | Google Fonts (Bricolage Grotesque, Inter, IBM Plex Mono), amber and pine, text at 12 to 14 px, glyph icons, "Concept draft" footer, BD and ACC codes among the forms           | Self-hosted Fira, tokens, 16 px floor, line icons, classification footer, live forms only; launcher and My work added                                                                                                        |
| Accounts draft         | Its own copies of the foundation ramps and font names, raw hex values, its own header                                                                                          | Semantic tokens from `shared/web`; the common header                                                                                                                                                                         |
| Admin draft            | Named "Admin MIS", with its own sign-in screen and theme switch                                                                                                                | Named Assets, so MIS means only the management app; Microsoft sign-in; tokens and `app.css` from its first screen (P5.4); the common header in P3.2                                                                          |
| P13 working model      | Teal accent, own palette, text at 12 to 14 px, "GC desk" and "OOS studies"                                                                                                     | Tokens, 16 px floor, "Verification desk" and "Out-of-scope studies"                                                                                                                                                          |
| New Joiner Exam (PE)   | The COO's own green palette with light and dark themes, 18 px text, large answer buttons with keys A to D, question navigator, timer chip, print rules; styles inside the page | Kept as it is in PE, with the styles moved to a file; in P3 the tokens, the common header and the classification footer, keeping the 18 px text, the large buttons and the keyboard keys, which suit a timed test on a phone |
