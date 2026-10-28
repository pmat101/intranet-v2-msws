# Design.md, design system for the BD app and intranet

| Control | Value |
| --- | --- |
| Document | PG/BD/IT-DSN-001 |
| Revision | v0.3, 12-Oct-26. Supersedes v0.2 of 19-Jul-26 |
| Owner | IT |
| Approver | CSO |
| Classification | INTERNAL |

**Changes from v0.2.** Records the app as built: eight stages, the dashboard tabs, the client panel, the lost and reopen dialogs. Adds the intranet homepage and the company logo. Section 9 sets out the app's position against the two corporate design systems issued since July, and the plan to move onto the newer one.

## 1. Two surfaces, two authorities

The **app chrome**, every screen staff work in, follows this document. What the app **sends outward**, client proposals and MIS for the Chairman, follows the corporate design language. The editorial rules bind both: Indian English, lakh and crore, SI units, sentence case, conclusion first, no em dashes, no emoji, none of the banned filler words.

## 2. Colour

Tokens live in `app/assets/tokens.css`. Light is the default; dark applies automatically when the device is set to dark mode. The manual switch planned in July, stored per person on the server, has not been built.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | #f5f8f4 | #0a1411 | Page background |
| `--card` | #ffffff | #101d18 | Cards, panels, tables |
| `--ink` | #0d2019 | #e8f2ea | Primary text |
| `--ink-soft` | #4c6156 | #9db3a6 | Secondary text, labels |
| `--line` | #dee8df | #1d2f27 | Hairlines |
| `--pine` | #0e3a2c | #6fcd9c | Headings, links. In dark mode this is a light green for text, never a fill |
| `--pine-a`, `--pine-b` | #0a2b21, #155540 | #08110e, #123528 | Header gradient; `--pine-b` is the safe dark fill in both themes |
| `--moss`, `--moss-soft` | #2e7e5a, #e2efe7 | #54b183, #14271f | Success, completed steps |
| `--amber`, `--amber-deep`, `--amber-soft` | #f27b21, #d8620f, #fdebdc | #ff9142, #ffa05c, #2a1c10 | Primary action, focus |
| `--river` | #2e7fa3 | #5fb0d2 | Information; water in the homepage hero |
| `--danger` | #b3372b | #e07a6d | Lost, overdue, below floor, errors |
| `--hero-ink`, `--hero-sub` | #f1f7f1, #c4dac8 | #edf6ee, #a9c4ae | Text on the header gradient |

A lesson from September: a fill that must carry light text in both themes uses `--pine-b`, not `--pine`, because dark mode turns `--pine` into a light text colour and the text becomes unreadable.

## 3. Typography

One family, **Aptos**, from the device: Aptos Display for page titles and large figures, Aptos for text, Aptos Mono for P-Codes, IDs and amounts, Aptos Narrow for dense tables. Fallbacks run through Segoe UI to the system face. Minimum text size is 12 px. Aptos is on Microsoft's published cloud font list, so it renders on every Perfact Office device without installation.

## 4. Components

**Buttons.** One amber primary action per view, stating what it does ("Create lead", "Start billing"), never "Submit". Secondary actions are outlined. Destructive actions, such as marking a project lost, are quiet outlined buttons that turn red on hover and always open a confirmation dialog.

**Forms.** Labels above fields; an error summary at the top lists every problem before anything is saved; each field shows its own error. Computed fields are read-only and say so. Choosing a person from a list fills and locks their email. "Others" in any list opens a field asking what it means.

**Client panel.** A read-only block on BD02 and BD03 showing the company, contact, email, phone, proposal ID, project, location and entity from the registers, with "Not recorded" where a value is missing. It carries its own styles, so a form needs only to import it.

**Dialogs.** Lost and reopen use a modal dialog: the dialog states what will happen, the cancel action is as easy to reach as the confirm action, and clicking outside closes it.

**Chips and dots.** Status chips always carry a label, never colour alone. Each project shows eight dots, one per step, filled when done.

**Tables.** Flat, hairline separators, amounts and codes in mono, right-aligned, with Indian digit grouping.

## 5. The eight-step signature

Every project is shown as eight steps: lead, approval, quote ladder, sent, commercials, billing, handover, closure. On the work list they are eight dots under the project; on the project page each step shows its date and detail. The stage names come from the `PipelineStages` list, so a change to the stages re-renders without redesign.

## 6. The intranet homepage

A separate, more expressive surface for everyone at Perfact, built to an Apple-like restraint: a translucent bar with small navigation, the company logo, and the signed-in person's Microsoft 365 photo (initials if none); one large greeting by first name; a single search across forms and resources, opened from anywhere with `/`; three primary tiles; resources as grouped text lists rather than a grid of identical cards; and the teams.

The one expressive element is the hero: a topographic survey sheet drawn in contour lines, with a stream running down a hillside, a tributary joining it, three survey stations and grid crosses. It reflects the logo's tree and water and the firm's field work. It draws in once, settling in under three seconds, and appears fully drawn for anyone with reduced motion set. It shows no data, readings or coordinates.

The logo sits in the bar at 30 px high with "Intranet" beside it. The browser tab uses the tree from the logo alone, since the full wordmark is illegible at 16 px.

## 7. Motion

Durations of 150 to 200 milliseconds, ease out. One page-load moment per page at most. Reduced-motion settings turn off everything that is not essential.

## 8. Accessibility

Every text colour reaches 4.5:1 against its background in both themes. Focus is always visible. Every form can be completed by keyboard. Status never relies on colour alone. Checked at each change, not retrofitted.

## 9. The corporate design systems

Two corporate systems have been issued since July, and the app's chrome predates both.

| | App today | Design Language v1 | Design System 2.1 (draft) |
| --- | --- | --- | --- |
| Typeface | Aptos | Aptos | Fira, with Hind for Indian scripts |
| Accent | Orange `#F27B21` | Gold `#FFCA37` | Gold `#FFCA37` |
| Brand green | Own pine and moss | Green 700 `#0B7743`, ink `#112A1E` | The same core, with full shade ranges |
| Dark mode | Follows the device | None | Manual switch only |
| Tokens | About 20, named by colour | A JSON block | 148, named by purpose, with components |

**The app's orange accent appears in neither system**, so the app is off-brand on its most visible colour. Design System 2.1 also provides exactly what the app needs: semantic tokens, components, status colours and a dark theme, all of whose text colours pass 4.5:1.

**Plan.** Move the app chrome onto Design System 2.1's tokens and components, keeping Aptos as the typeface and making dark mode follow the device with the manual switch as an override. Do it after the Governing Council's decision on the typeface, not before, since the token file would otherwise change twice.

**Points raised with the CSO on Design System 2.1.** Fira does not appear on Microsoft's published cloud font list, which includes Aptos and Nirmala UI, so it may not be selectable in Word and PowerPoint; this needs testing on a staff machine before any decision. Print colours (CMYK and Pantone), present in v1, were dropped, but visiting cards and printed reports need them. The accessibility standard moved from WCAG 2.2 to 2.1, which can return to 2.2 at no cost. Dark mode should follow the device. The version numbering differs across the files and should use one scheme.
