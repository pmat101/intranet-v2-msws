# Patterns

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-DSN-001, part 4 of 6                |
| Revision       | v4.0, 23-Nov-26                               |
| Classification | INTERNAL                                      |

## 1. Page skeleton

Every page has the same order, so the keyboard, a screen reader and the printer meet the same structure:

```html
<html lang="en-IN">            <!-- data-theme="dark" set in <head> when chosen -->
<body class="pf">
  <a class="pf-skip" href="#main">Skip to main content</a>
  <header class="pf-header">…</header>
  <main id="main" tabindex="-1">
    <div class="pf-title-block">…</div>
    …content…
    <footer class="pf-classification pf-classification--screen">…</footer>
  </main>
  <div class="pf-toast-region" role="status" aria-live="polite"></div>
  <div class="pf-classification pf-classification--print">…</div>
</body>
```

1. The `<title>` reads "Page · App", for example "Laptop register · Assets".
2. One H1 per page; headings run in order without skipping a level.
3. After a route change inside an app, focus moves to `<main>` and the title updates.

## 2. Page templates

Each new page names its template before it is built.

| Template     | Used for                                               | Shape                                                                                                     |
| ------------ | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Register     | Assets registers, BD work list, Accounts invoices      | Title block with primary "Add"; optional key figures; filters; data grid; paging                         |
| Record       | An asset, a project (P-Code), an invoice               | Title block with the ID in mono and the status lozenge; details as a two-column definition list; related grids; history timeline |
| Queue        | "Handed over, not yet taken up", "Achieved, not yet billed" | Title block with the count; a data grid sorted by date sent, oldest first; warning lozenges on rows waiting too long |
| Dashboard    | Intranet home, MIS, Assets dashboard                   | Title block; up to four key figures; then panels, each with its own title, "as of" line and link to the full list |
| Form         | Intranet forms, handover, closure                      | Title block; one column of fields at most 40 em wide, grouped by fieldset; actions at the end           |
| Settings     | Users, categories and fields, backup                   | Title block; sections with H2; a grid or a short form per section                                        |
| Launcher     | Intranet home                                          | Launcher tiles, three across, only for apps the person may open                                          |

## 3. Where an edit happens

| Change                                              | Surface                                                  |
| --------------------------------------------------- | -------------------------------------------------------- |
| One field, such as a status                         | In place: the lozenge opens a menu of statuses            |
| Adding or editing a record with up to about 12 fields | Dialog                                                 |
| A record with many fields, attachments or steps     | Its own page, with its own address                        |
| Anything destructive                                | A confirmation dialog naming the object and the result   |

A dialog is never used for navigation, and never opens another dialog except for a confirmation.

## 4. Forms

1. Labels above fields; one column; related fields in a `<fieldset>` with a `<legend>`.
2. Sensible defaults: today's date, the person's own office, the last status used.
3. Validate when a field is left and on submit. An error clears as soon as the value is valid.
4. **Error summary.** When a submit fails, a danger callout appears at the top of the form with the heading "There is a problem" and one link per error, each going to its field. It takes focus (`tabindex="-1"`). The inline errors stay beside their fields.
5. On success the dialog closes or the page moves on, and a toast names the result and the reference.
6. Long forms keep a draft in the browser until submitted, and say so beneath the actions: "Your answers are kept on this device until you submit."

## 5. Empty, loading and error states

| State                     | What the panel shows                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Empty, first use          | One sentence on what will appear and the primary action to add the first item: "No laptops yet. Add the first one, or import them from Excel." |
| Empty after filtering     | "No laptops match these filters." and a "Clear filters" button                                             |
| Loading                   | Nothing under 100 ms; a one-line status in the panel's reserved space beyond a second                      |
| Another app unreadable    | The data unavailable notice, with "Try again"; the rest of the page stays usable                           |
| Failed request            | What happened and what to do next, with a retry: "The register could not be saved. Check the connection and press Save again." |
| No access                 | The refused page                                                                                           |

## 6. Navigation and state

1. Every view has its own address, including a record, a filtered register and a sorted grid, so the back button, a refresh and a shared link all return to the same view.
2. Going back restores the scroll position, filters and sort.
3. Keyboard shortcuts are offered, never required: `/` for search, `N` for the view's primary "Add" when no field has focus. They are listed under Help.

## 7. Theme

1. `specimen-theme.js` (or its copy in `shared/web`) runs in `<head>`: it reads the saved choice and, if there is none, the device setting, and sets `data-theme="dark"` before the page draws, so there is no flash.
2. The theme control in the person's menu offers Light, Dark and Match device, stores the choice per app and updates `data-theme` at once.
3. Stylesheets never test `prefers-color-scheme` themselves; they read only `data-theme`. One switch, one source of truth.

## 8. Print

A printed page is a document. `pf-app-tokens.css` and `pf-reference.css` provide all of the following; an app adds a print-only footer element and, where needed, `.pf-noprint`.

1. **Page.** A4 portrait, 20 mm margins at the top and sides and 24 mm at the foot, set by `@page`.
2. **Theme.** Always light, whatever the screen shows. The print block in `pf-app-tokens.css` restores every light token with a selector that outranks the dark rule.
3. **What is hidden.** The header, navigation, buttons, tabs, filters, paging, checkboxes, dialogs, toasts and anything marked `.pf-noprint`. Focus rings are not printed.
4. **Type.** 12 pt body, 11 pt tables; mono cells and lozenges do not wrap.
5. **Tables.** The header row repeats on every sheet (`thead` as a header group, not sticky) and no row breaks across sheets. Sort buttons print as plain header text.
6. **Classification footer.** The `.pf-classification--print` element holds the word, the app, the page title and the print date. It is fixed to the foot of the content area, so every browser repeats it on every sheet. Chromium-based browsers also print "Page n of m" at the bottom right from the `@page` margin box.
7. **Links** to outside addresses print their address after the words.
8. **"As of" lines** print with their panels.
9. **QR labels** use their own print view with label sizes and no classification footer on each label; the sheet carries it once.

## 9. Downloads

Excel downloads are Table-formatted, with data validation on every dropdown column, Indian number format, dates as dd-mmm-yy, and the classification word in the print footer of every sheet.

## 10. Phones

1. Test at 375 px: no sideways scroll on the page, controls at least 44 px, text at 16 px.
2. The header keeps the logo, the app name and Apps; sections fold into a menu.
3. Data grids scroll inside their frame; a register may offer a card view where each card is one row, with the same fields in the same order.
4. The page title block's actions wrap beneath the title; the primary action may also appear as a floating button at the bottom right, 56 px, clear of the browser's own bars.

<br>

INTERNAL
