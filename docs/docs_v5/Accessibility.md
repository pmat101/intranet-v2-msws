# Accessibility

| Control        | Value                                         |
| -------------- | --------------------------------------------- |
| Document       | PG/INT/IT-DSN-001, part 5 of 6                |
| Revision       | v4.0, 23-Nov-26                               |
| Standard       | WCAG 2.1 AA in both themes, with the WCAG 2.2 AA additions listed in section 1.6 |
| Classification | INTERNAL                                      |

## 1. Requirements

### 1.1 Perceivable

1. Text contrast at least 4.5:1, and 3:1 for text of 24 px and above (or 18.67 px bold), in light and in dark. Control borders, focus rings, icons that carry meaning and chart marks at least 3:1 against what is next to them.
2. No text below 16 px on screen.
3. Status is never colour alone: every lozenge carries its word; every chart series is labelled directly.
4. Every meaningful image has alt text; the logo's reads "Perfact Intranet home". Decorative images and icons beside words are hidden (`alt=""` or `aria-hidden="true"`).
5. Charts carry `role="img"` and a label stating the finding, with the data as a table.
6. Text can be enlarged to 200 per cent and the page reflows at 320 px wide without sideways scrolling, except data grids inside their own frame.
7. `lang="en-IN"` on `<html>`; `lang="hi"` on Hindi passages.

### 1.2 Operable

1. Everything works by keyboard, in an order that follows the page.
2. The focus ring (2 px, `--pf-color-border-focused`, 2 px offset) is visible on every control in both themes.
3. A skip link to the main content is the first thing on every page.
4. Dialogs keep focus inside while open, close on Escape and return focus to the control that opened them. Menus close on Escape and return focus to their button.
5. Sticky headers never hide the focused control (`scroll-padding-top`).
6. Controls are at least 40 px tall, and 44 px on phones; every pointer target is at least 24 by 24 px with space around it.
7. Movement is under 400 ms and stops under reduced motion. Nothing flashes, loops or moves on its own.
8. Nothing depends on hover, a drag or a gesture alone.

### 1.3 Understandable

1. Every input has a visible label joined to it; help text and errors are joined with `aria-describedby`.
2. Errors say what is wrong and how to fix it, appear beside the field, are listed in an error summary that takes focus after a failed submit, and mark the field `aria-invalid="true"`.
3. The same thing has the same name everywhere; the header and its items are in the same place on every page.
4. Information already given in a process is not asked for again.

### 1.4 Robust

1. Native elements first: `<button>`, `<a>`, `<table>`, `<dialog>`, `<select>`, `<input type="checkbox">`. ARIA only where no native element fits.
2. Sortable headers carry `aria-sort`; toggles carry `aria-pressed`; menus `aria-expanded`; the current page or section `aria-current`.
3. Status messages (toasts, a new sort, a saved record) are announced through a `role="status"` region without moving focus.

### 1.5 Sign-in

Sign-in is by Microsoft account. Where an app still has its own sign-in, the fields allow paste and password managers (`autocomplete="username"` and `"current-password"`), and the password field has a Show control.

### 1.6 WCAG 2.2 additions adopted

Focus not obscured (2.4.11), target size minimum (2.5.8), dragging alternatives (2.5.7), consistent help (3.2.6), redundant entry (3.3.7) and accessible authentication (3.3.8).

## 2. Release checks

A page passes these before it is released. The automated checks run with Playwright against the app on localhost.

| Check                         | How                                                                                                             | Pass                                                    |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Text contrast, light          | Measure every visible text node against its composed background                                                 | No node below its threshold                             |
| Text contrast, dark           | The same with `data-theme="dark"`                                                                               | No node below its threshold                             |
| Focus rings                   | Press Tab through the page in each theme; read the outline of each focused element                              | Every stop shows a 2 px ring                            |
| Sorting                       | Press each sortable header twice by mouse and once by keyboard                                                  | Order changes; `aria-sort` and the caption match         |
| Dialog                        | Open by keyboard; Tab through; press Escape; open and press Close; open and click the backdrop                  | Focus stays inside; each closes; focus returns to the opener |
| Error summary                 | Submit a form with a required field empty                                                                       | Summary takes focus; field has `aria-invalid`; link moves to the field |
| Print                         | Emulate print in dark mode; print to A4 PDF with a grid long enough for two or more sheets                      | Light theme; header row and classification on every sheet |
| Phone                         | Load at 375 px                                                                                                  | No sideways scroll on the page                          |
| Console                       | Collect console errors and failed requests while running the checks                                             | None, apart from an expected sign-in check before sign-in |
| Reduced motion                | Emulate `prefers-reduced-motion: reduce`                                                                         | Dialogs and toasts appear without movement              |
| Screen reader                 | VoiceOver on Safari and NVDA on Edge: read the title block, sort a column, open and close a dialog              | Each change is announced in words                       |

<br>

INTERNAL
