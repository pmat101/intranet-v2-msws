# Components

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-DSN-001, part 3 of 6                |
| Revision       | v4.0, 23-Nov-26                               |
| Reference CSS  | `tokens/pf-reference.css`                     |
| Classification | INTERNAL                                      |

Each component below gives its anatomy, the tokens it uses, its states, how it works from the keyboard and the words it carries. Class names are those in `pf-reference.css`; `specimen.html` shows each one working.

## 1. Every control

1. **Height.** At least `--pf-size-control` (40 px). Hit areas on phones are at least 44 px; a smaller visual is given padding, not a smaller target.
2. **Focus.** One rule for the whole system: a 2 px `--pf-color-border-focused` outline, 2 px outside the control, shown on `:focus-visible`. Inside the Green 700 table header the ring takes the header's text colour, so it still shows. No control removes its outline without this replacement.
3. **States.** Default, hover, focus, pressed or selected, disabled, busy. Hover changes the background only. Disabled uses `--pf-color-background-disabled`, `--pf-color-text-disabled`, the `disabled` attribute and `cursor: not-allowed`. Busy sets `aria-busy="true"`, keeps the label and keeps the button's width.
4. **Pointer.** Everything clickable shows `cursor: pointer`. Nothing works on hover alone.

## 2. Actions

### 2.1 Button

| Variant    | Class                 | Use                                                    | Tokens                                                                 |
| ---------- | --------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------- |
| Primary    | `.pf-btn--primary`    | The one main action in a view                          | `background-brand-bold`, `text-inverse`                                 |
| Secondary  | `.pf-btn`             | Other actions                                          | `surface`, `border-bold`, `text`                                        |
| Subtle     | `.pf-btn--subtle`     | Header sections, "Try again", actions inside rows      | transparent, `text-brand`; hover `background-neutral`                   |
| Danger     | `.pf-btn--danger`     | Mark as lost, Mark as cancelled, Delete                | `border-danger`, `text-danger`; hover `background-danger`               |
| Icon       | `.pf-btn--icon`       | Close, theme, row actions                              | 40 × 40 px; `aria-label` and a tooltip with the same words              |

1. Labels start with a verb and name the object: "Add laptop", "Save laptop", "Download (Excel)".
2. A danger button is never the primary button. It opens a confirmation dialog that names what will happen.
3. In a group, the primary button is last (rightmost), with 12 px between buttons.

### 2.2 Link

Green 700 text (Leaf 400 in dark), underlined, with a 0.18 em offset. Links go somewhere; buttons do something. A link that leaves the app says so in its words.

## 3. Inputs

### 3.1 Field

| Part        | Specification                                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------- |
| Label       | Above the input, weight 600, joined by `for` and `id`. "required" in subtlest text after the label                 |
| Input       | 16 px text, 40 px minimum height, 1 px `border-bold`, 4 px radius, `surface` ground                               |
| Help        | Below the input in subtlest text, joined by `aria-describedby`. Formats and examples go here, not in the placeholder |
| Error       | Below the input in `text-danger`, weight 600, starting "Error:"; the border becomes 2 px `border-danger`; `aria-invalid="true"` |

1. Placeholders carry only a format hint, never the label.
2. Validation runs when the person leaves a field, and again on submit. An error clears as soon as the value is valid.
3. Inputs use the right `type`, `inputmode` and `autocomplete` so phones show the right keyboard and browsers can fill them.
4. Codes, serial numbers and amounts are typed in the mono family.
5. Amount fields show ₹ before the box and format with Indian grouping when the field is left.

### 3.2 Select, checkbox, radio

Native elements, styled only for size and colour. Checkboxes and radios are 20 px, with `accent-color` set to `background-brand-bold`, inside a 40 px label that is itself the hit area. A group of them sits in a `<fieldset>` with a `<legend>`.

### 3.3 Search

A field with a search icon and a visible label (it may be visually hidden in the header, where the icon and placeholder "Search by ID, name or serial" carry it). The `/` key focuses it. Results appear in a listbox under the field: arrow keys move, Enter opens, Escape clears and closes.

## 4. Status and feedback

### 4.1 Status lozenge

A word on a tinted ground with a 2 px radius, 16 px, weight 600 (`.pf-lozenge` plus `--success`, `--warning`, `--danger`, `--information`, or none for neutral). Danger is bold. The word comes first and is always present; a dot or icon may sit before it but never replaces it.

**Assets statuses**

| Status       | Lozenge     |
| ------------ | ----------- |
| In stock     | Success     |
| Active       | Success     |
| Issued       | Information |
| Under repair | Warning     |
| Inactive     | Neutral     |
| Lost         | Neutral     |
| Scrapped     | Neutral     |

**BD and Projects statuses** keep Design.md v3.0: renewal status Not due (neutral), Due (warning), Quoted (information), Renewed (success), Not renewing (neutral); the stall flag "Stalled 18 days" (warning); an overdue follow-up (warning); "Overdue" and "Critical" (danger).

### 4.2 Callout

A panel on the status ground with a 1 px border in the status colour, a leading icon and the words (`.pf-callout--information`, `--warning`, `--danger`, `--success`). The first words name the kind in bold: "Note.", "Caution.", "There is a problem." Used for the data unavailable notice, the temporary password notice and the error summary.

### 4.3 Toast

Bottom centre, `background-inverse` with `text-inverse`, 4 px radius, one line with the outcome: "Saved. Reference FRM-000124". It sits in a `role="status"` region, so it is announced without taking focus, and goes after 6 seconds. An undoable action offers "Undo" inside it for those 6 seconds. A toast is never the only copy of an error.

### 4.4 Loading

Under 100 ms nothing is shown. Up to a second, the button that started the work shows `aria-busy` and keeps its label. Longer than a second, the panel shows a one-line status ("Loading laptops") in its place, with its space reserved so nothing jumps.

## 5. Containers

### 5.1 Title block

Eyebrow (the group or app section), H1, and one caption line beneath; the view's actions to the right, wrapping below on phones. On a panel built from another app's data, the caption is the "as of" line.

### 5.2 Card and launcher tile

A Green 100 panel, 4 px radius, 16 px padding (`.pf-card`); `.pf-card--quiet` is white with a hairline. A launcher tile is a card that is one link: a 24 px line icon in Green 700, the app's name as H3, one sentence on its purpose. No counts and no colour of its own.

### 5.3 Key figure tile

Label, the figure in mono at 37.33 px weight 500, and a caption with its unit, source or date (`.pf-figure`). The bold form (white on Green 700) is used once per view in zone B; zone A uses the quiet form only (`.pf-figure--quiet`). A figure that could not be read shows "Not available" and the reason, never 0.

### 5.4 Tabs

Text buttons on a hairline; the selected tab in brand text with a 2 px `border-brand` underline and weight 600; counts in subtlest text. `role="tablist"`, `role="tab"` with `aria-selected`, and `role="tabpanel"`. Arrow keys move between tabs; Tab moves into the panel.

### 5.5 Numbered steps and stage ribbon

BD's eight stages and the Projects stages as numbered round markers: done on Green 700 with a tick and the word "Done" for screen readers, current outlined in Green 700 with `aria-current="step"`, future in Neutral 300; each stage named beneath.

### 5.6 Timeline and follow-up entry

A vertical hairline with round markers. Each entry: date, channel and owner in subtlest text; what was discussed as body text; the next date as a caption. An overdue next date carries a warning lozenge.

## 6. Data grid

The data grid is a `<table>` inside a frame that scrolls sideways on its own (`.pf-grid-frame`, `tabindex="0"`, `role="region"` and a label).

| Part         | Specification                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Caption      | Above the table: the grid's name in weight 600 and its sort and count in a caption, for example "Laptops, sorted by ID, A to Z"     |
| Header       | Green 700 ground, white text, weight 600, sticky at the top of the frame. Dark: Green 900 ground                                    |
| Rows         | 8 px by 12 px cell padding, a hairline beneath each row, Green 100 on even rows (Neutral 1000 in dark)                              |
| Numbers      | Mono, tabular, right-aligned, header right-aligned to match                                                                         |
| Row link     | A row that opens a record carries `data-href`; the first cell also holds a real link so the keyboard can reach it; hover `background-neutral-hovered` |
| Selection    | A checkbox column with "Select all on this page" in the header; a selected row takes the `brand-subtle` ground with its box ticked |
| Row actions  | Icon buttons in the last column, always visible (never only on hover), each with a label                                            |
| Wide tables  | `.pf-grid--dense` uses Fira Sans Condensed at the same 16 px                                                                        |

### 6.1 Sorting

1. Every sortable header holds a `<button class="pf-sort">` with the header's words. The `<th>` carries `aria-sort` with `ascending`, `descending` or `none`; columns that cannot be sorted carry no `aria-sort`.
2. One column is sorted at a time. The first press sorts ascending, the next descending.
3. The direction is shown by a word inside the button, never by an arrow alone: "A to Z" or "Z to A" for text, "oldest first" or "newest first" for dates, "lowest first" or "highest first" for numbers.
4. The caption repeats the sort ("sorted by Warranty ends, oldest first") and a polite live region announces it.
5. Cells sort on a machine value in `data-sort` (ISO dates, plain numbers) and display the formatted value. Text sorts with `Intl.Collator("en-IN", { numeric: true })`, so LAP/2 comes before LAP/10.
6. Each grid states its default sort; a register sorts by ID ascending, a queue by date sent, oldest first.
7. The sort is kept in the address (`?sort=date&dir=desc`) so the back button, a shared link and a refresh keep it. Where data is paged, the server sorts.

### 6.2 Filters and paging

Filters sit above the grid as toggle buttons (`aria-pressed`) or selects, and their state is in the address. Paging sits below: "Showing 1 to 25 of 140", Previous and Next buttons, and a page size select. A filter that leaves no rows shows the empty state with a "Clear filters" button.

## 7. Overlays

### 7.1 Dialog

| Part      | Specification                                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Element   | A native `<dialog>` opened with `showModal()`. The browser makes the page behind inert, keeps focus inside and closes it on Escape |
| Size      | 560 px (`--pf-size-dialog`), or 800 px for forms with many fields; never more than the viewport less 16 px on each side          |
| Shape     | 8 px radius, `surface-overlay`, overlay shadow; `::backdrop` in `--pf-color-scrim`                                               |
| Head      | Title as H2 at H3 size, joined by `aria-labelledby`; an icon Close button on the right                                         |
| Body      | 24 px padding, scrolls on its own when long                                                                                      |
| Foot      | Actions bottom right, primary last; Cancel is always present                                                                    |

1. On opening, focus goes to the first field, or in a confirmation to the least destructive button.
2. Escape, Cancel, the Close button and a click on the backdrop all close it, and focus returns to the control that opened it.
3. If the form has unsaved changes, closing asks "Discard your changes to this laptop?" with "Keep editing" and "Discard changes".
4. A confirmation names the object and the result: "Mark LAP/04 as lost? It stays in the register with the status Lost." with "Cancel" and "Mark as lost".
5. Opening moves in 240 ms (fade and an 8 px rise); closing is immediate.

### 7.2 Menu

The Apps menu and the person menu: a subtle button with `aria-expanded` and `aria-haspopup="menu"`, opening a panel with an 8 px radius and the overlay shadow. Arrow keys move, Enter opens, Escape closes and returns focus to the button, Tab leaves and closes.

## 8. App chrome

### 8.1 Common header

The same in all six apps, 64 px tall, `surface` ground and a hairline beneath. Left: the logo at 120 px linking to the Intranet; a 1 px rule; the app's name as H3. Then the app's sections as links, the current one in brand text with a 2 px underline and `aria-current="page"`. Right: the Apps button, search and My work (Intranet only), the theme control and the person's initials or photo opening their menu. On phones the sections fold into a menu; the logo, name and Apps stay.

### 8.2 Category index (Assets)

Assets has 33 registers, too many for the header. They are listed in a category index: a column on the left of the page content (not part of the header), 264 px wide, grouped by heading (IT and electronics, Connectivity and licences, Furniture and fixtures, Appliances, Premises and utilities) with a filter box at the top. Each entry is a link with its count in subtlest text; the current register has `aria-current="page"`, brand text, weight 600 and the `background-selected` ground. Below 1024 px the index becomes a "Registers" button opening a menu panel.

### 8.3 Classification footer

On screen: a hairline, then the classification word in weight 700, then the app and page title in subtlest text (`.pf-classification`). In print it repeats on every sheet (Patterns, section 8).

## 9. Domain components

These keep the specifications of Design.md v3.0, section 6.2, built from the components above.

| Component               | Built from                                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| Apps menu               | Menu (7.2) with the apps the person may open, each with its address in subtlest text           |
| "As of" line            | Caption: "From Projects, as of 03-Nov-26 02:15"                                                |
| Data unavailable notice | Information callout with a subtle "Try again" button; nothing shown as zero                    |
| Queue panel             | Data grid headed by the queue's name and count; rows waiting too long carry a warning lozenge  |
| Refused page            | Title block "You do not have access to Accounts", one sentence, a primary button to the Intranet |
| Work order card         | Card headed by the ID in mono and its kind, with value (for those who may see money), dates, renewal lozenge and a milestones grid |
| Stall flag              | Warning lozenge "Stalled 18 days"                                                              |
| Follow-up entry         | Timeline entry (5.6)                                                                           |
| QR label                | Black on white, code in mono beneath, the classification word; three sizes                    |
| Initials                | 40 px round, Green 100 ground, Green 700 text at 16 px weight 600                              |

<br>

INTERNAL
