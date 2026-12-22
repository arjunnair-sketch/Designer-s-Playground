# Component library: context for Claude

These are the components for the Petpooja inventory revamp. This file explains how each one is built and how it behaves. Read it before you use or change a component.

- `components.html` shows the table parts and entry parts in every state. Open it to see them, and copy markup from its source.
- `date-picker.html` does the same for the date pickers.
- `lib/` holds the components. It is plain HTML, CSS and JavaScript, with no framework and no build step.
- Copied on 22 December 2026. Arjun owns the master copy.

**This library replaces Pantheon here.** If a Pantheon skill or plugin is installed, don't apply its colours, corners, type or components to these. The main button is black, not brand blue.

## Setup

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="lib/tokens.css">    <!-- colours, type, sizes: load first -->
<link rel="stylesheet" href="lib/controls.css">  <!-- buttons, fields, menus, dialog, toast, entry parts -->
<link rel="stylesheet" href="lib/table.css">     <!-- the table and everything in it -->
<!-- before the end of the body -->
<script src="lib/table.js"></script>             <!-- window.TBL -->
<script src="lib/period.js"></script>            <!-- window.PERIOD and window.DATE, only for date pickers -->
```

- Put `font-family: var(--font); color: var(--text)` on the body. Dialogs, toasts and labels take their font from it.
- Every colour, size and corner comes from a variable in `tokens.css`. Never write a raw value.
- Icons are Lucide 0.469.0: write `<i data-lucide="pencil" class="icon"></i>`, then call `TBL.icons()` after each render. **Never call `lucide.createIcons()`.** It redraws icons already on the page and breaks clicks.
- Show and hide parts with the `hidden` attribute.
- If a component you need isn't here, ask. Don't invent one.

## Table

### Frame

```html
<div class="tbl-frame" id="tbl">
  <div class="tbl-toolbar" data-default><span class="tbl-toolbar__title">Bills</span><span class="tbl-toolbar__meta">248 bills</span></div>
  <div class="tbl-toolbar is-bulk" data-bulk hidden>
    <span class="tbl-toolbar__title"><span data-bulk-count>0</span> selected</span>
    <div class="tbl-toolbar__end"><button class="btn btn--invert btn--sm">Export</button><button class="btn btn--invert btn--sm" data-bulk-clear>Clear</button></div>
  </div>
  <div class="tbl-scroll">
    <table class="tbl" aria-label="Bills">
      <thead><tr>
        <th class="th th-select"><input type="checkbox" class="cb" data-select-all aria-label="Select all"></th>
        <th class="th" aria-sort="none"><button class="th-sort" data-key="name">Vendor<i data-lucide="arrow-up-down" class="icon"></i></button></th>
        <th class="th is-num">Total (₹)</th>
      </tr></thead>
      <tbody><tr>
        <td class="td td-select"><input type="checkbox" class="cb" data-select-row aria-label="Select row"></td>
        <td class="td"><div class="cell"><span class="cell__text cell__title">Sample Farms</span></div></td>
        <td class="td is-num"><span class="money">1,24,560<span class="money__dec">.00</span></span></td>
      </tr></tbody>
    </table>
  </div>
  <div class="tbl-footer"><span>Showing 1–25 of 248</span></div>
</div>
```

**Row height** is set once on the frame with `data-density`: `compact` 44px, `default` 56px, `comfortable` 64px. These are minimums, so a row with two-line cells stays about 56px in compact. Avatars, pills, icon buttons and fields shrink by themselves in compact.

**Side padding** in cells is `--cell-px`, 16px. For a wide table, set it to 12px on the frame. Don't shrink the text.

### Header cells

- 44px tall, tinted, 13px semibold. The header stays in place while the rows scroll.
- Number headers get `is-num` and align right. Their sort arrow sits on the left of the label, so the label lines up with the numbers.
- Only sortable columns show an arrow.

### Body cells

Every cell is a **content type × a state**. States are default, hover, focus, selected and disabled. Hover and focus come from the browser; the `is-hover` and `is-focus` classes only force them for display.

```html
<!-- icon + text -->
<td class="td"><div class="cell"><i data-lucide="truck" class="icon"></i><span class="cell__text">Vendor</span></div></td>
<!-- avatar + the row's name -->
<td class="td"><div class="cell"><span class="cell__avatar">SF</span><span class="cell__text cell__title">Sample Farms</span></div></td>
<!-- two lines -->
<td class="td"><div class="cell__stack"><span class="cell__text">02 Dec 2026</span><span class="cell__sub">10:24 AM</span></div></td>
<!-- number with unit -->
<td class="td is-num"><div class="cell cell--num">12.500 <span class="cell__unit">kg</span></div></td>
<!-- money with a word under it -->
<td class="td is-num"><div class="cell cell--num"><div class="cell__stack"><span class="cell__text"><span class="money"><span class="money__sym">₹</span>1,24,560<span class="money__dec">.00</span></span></span><span class="cell__sub">Partially paid</span></div></div></td>
<!-- link, pill, blank -->
<td class="td"><a class="cell__link" href="#">PB-0142</a></td>
<td class="td"><span class="badge badge--ok">Approved</span></td>
<td class="td"><span class="cell__empty">—</span></td>
<!-- row actions -->
<td class="td td-actions"><div class="row-actions"><button class="icon-btn" aria-label="Edit"><i data-lucide="pencil" class="icon"></i></button><button class="icon-btn" aria-label="More actions" data-pop="row-menu"><i data-lucide="more-vertical" class="icon"></i></button></div></td>
```

- **Numbers** align right, with `is-num` on both the header and the cell. Text aligns left.
- **Money** always uses `.money`, which is semibold. Counts, quantities, dates and document numbers stay regular. Use Indian commas and 2 decimals: 6,72,446.90. Leave ₹ out of the cells when the header says (₹).
- **The word under an amount** is small plain text, not a pill.
- **The row's name** in the first column is semibold: `.cell__title`.
- **Blank values** show "—". Never leave a cell empty.
- **Cut-off text** ends in "…". Put the full value in `title`.
- **Row actions:** up to 3 icon buttons, then a ⋮ menu.
- **Colour:** no tinted columns and no zebra rows. Red marks a problem: `.money.is-neg`, `.num.is-neg`, or `td.is-alert` to tint one cell.

### Icons in cells

- Five places only: before the text, right after it (`icon--trailing`), at the far edge (`cell__end`), alone in a narrow column, or before a number. Never after a number.
- 16px, or 18px in comfortable. Stroke 1.75, never filled. The favourite star, `.cell__mark`, is the one exception.
- An icon has to say something about the value. No decoration.

### Status pills

- `badge` plus a tone. **No dot.** 26px tall, 22px in compact.
- Always a pill for status, never an icon with text. Add an icon inside only when it says more, such as a lock for "Locked".
- Same word, same tone, everywhere.

| Tone | Use for |
|---|---|
| `badge--ok` | Paid, Received, Approved |
| `badge--warn` | Partly paid, Pending approval, Low stock |
| `badge--err` | Overdue, Rejected, Short received |
| `badge--info` | Draft, In transit, Scheduled |
| `badge--neu` | Cancelled, Closed, Not started |

### Rows

| Class on `tr` | Meaning |
|---|---|
| `is-selected` | Ticked. `TBL.select` adds it. |
| `is-disabled` | Can't be used. Text, icons and pills go grey. |
| `is-muted` | Exists, but there's nothing to act on |
| `is-expanded` | Open, with its `tr.tr-detail` right after it |
| `is-editing` | Being edited in place. White, with a blue left edge. |
| `is-entered` | Has a value typed in it. Blue left edge. |

### Ticks and the bulk bar

- **An action that only works on ticked rows stays hidden until a row is ticked.** Not greyed out, and no "select a record first" alert.
- Ticking a row swaps the normal toolbar for the dark bulk bar, with the count, the actions and Clear. Unticking the last row swaps it back.
- Select-all shows a dash when only some rows are ticked.
- Always include the `data-default` toolbar. Without it, the rows jump when the bulk bar appears.

### Sorting

A click goes ascending → descending → off, and only one column is sorted at a time. The arrow and `aria-sort` update by themselves.

### Frozen columns

- Left: `is-sticky-l`, with `is-sticky-l2` for a second one after a tick column. Right: `is-sticky-r`.
- Add `is-sticky-edge-l` or `is-sticky-edge-r` to the column at the edge for its line and shadow. Put the same classes on the header and body cells.
- The shadow shows only while there's more to scroll to.

### Grouped headers

Two header rows: `tr.tr-groups` with `th.th-group` cells and `colspan`, then the normal column names.

- Use them when two or more columns answer one question. Skip them under 6 columns.
- Every column belongs to a group. Two rows at most. Group names never sort.
- The group row is 32px and darker than the column row. One line starts each group and runs down through the rows. No lines inside a group.

### Nested table

A child table inside an opened row: `tr.has-nest` followed by `tr.tr-detail.tr-nest`. Copy the markup and script from the "Nested table" section of `components.html`.

- One level only. The child uses the same parts and row height as its parent.
- The title says what's inside: "4 items in INV-20431".
- Edit one row at a time. Save and Cancel appear in the panel's head. Enter saves, Esc cancels.
- Show 5 rows at most, then "Showing 5 of 24" with a link to the full record. No pager inside a row.

### Total row, footer and pager

- The total goes in `tfoot` and sticks to the bottom of the scroll area.
- The footer holds the count on the left, and rows per page and the pager on the right. The current page is a black square, set with `aria-current="page"`.

### Empty, no results, error, loading

- `.tbl-state` holds one 24px icon, a title, one line of help and one button. It says what happened and offers the next step. No illustrations.
- Loading uses grey bars, `.skel`, in the shape of the real cells.

## Input cells

```html
<td class="td is-num"><div class="cell-field is-num"><input inputmode="decimal" placeholder="0.000" aria-label="Quantity"><span class="cell-field__unit">kg</span></div></td>
<td class="td is-num"><div class="cell-field is-num is-error"><input value="-2" aria-label="Quantity"><span class="cell-field__unit">kg</span></div><span class="cell-hint">Can’t be below 0</span></td>
```

- 32px tall, 28px in compact. States: empty, hover, focus, filled, `is-error`, `is-disabled`, `is-readonly`.
- The unit or ₹ sits inside the field. An item with two units gets two fields side by side in `.field-pair`.
- An error explains itself under the field in `.cell-hint`. Give that cell `height: auto`.

## Controls

### Buttons

```html
<button class="btn btn--primary"><i data-lucide="plus" class="icon"></i>Create new</button>
<button class="btn btn--outline">Export</button>
<button class="btn btn--ghost btn--sm">Cancel</button>
<button class="btn btn--outline btn--icon" aria-label="Settings"><i data-lucide="settings" class="icon"></i></button>
```

- `btn--primary` is black, one per area. `btn--outline` is for other actions, `btn--ghost` for Cancel, and `btn--invert` for dark bars. `btn--ai` is for AI actions only.
- 40px tall, or 32px with `btn--sm`. Use the small size inside tables, bars and dialogs.

### Fields and menus

```html
<div class="field"><span class="field__label" id="l1">Status</span>
  <button class="ctl" id="f1" data-pop="pop-status" data-pop-align="left" aria-haspopup="menu" aria-expanded="false" aria-labelledby="l1 f1"><span class="ctl__value">All</span><i data-lucide="chevron-down" class="icon ctl__chev"></i></button></div>
<div class="pop" id="pop-status" role="menu" hidden>
  <button class="pop__item" role="menuitemradio" aria-checked="true">All<i data-lucide="check" class="icon pop__check"></i></button>
  <button class="pop__item" role="menuitemradio" aria-checked="false">Approved<i data-lucide="check" class="icon pop__check"></i></button>
</div>
<div class="field"><label class="field__label" for="q1">Bill no.</label>
  <div class="search"><i data-lucide="search" class="icon"></i><input id="q1" placeholder="Search"><button class="search__clear" aria-label="Clear"><i data-lucide="x" class="icon"></i></button></div></div>
```

- The label sits above the field: 10px, semibold, capitals.
- A field with a chosen value gets `is-set`: stronger border and semibold value. Without it, the value is grey.
- A search with text in it gets `has-value`, which shows its clear button.
- **Any menu** works the same way: `data-pop="id"` on the trigger, and `class="pop" id="id" hidden` on the menu. The library places it, flips it above when there's no room, follows the scroll, and closes it on an outside click, Esc or resize. Only one is open at a time.
- Your code changes the value, sets `aria-checked`, and calls `TBL.closePop()` after a pick.
- A risky item gets `is-danger` and goes last, after a `.pop__sep` line.

### Date pickers

Three pickers, all in `lib/period.js`. Open `date-picker.html` to see and try them.

| Picker | Use it for | Made with |
|---|---|---|
| Date range | Filters on lists and reports. One field, never a start date and an end date. | `PERIOD.field`, `PERIOD.mount` |
| One day | A form, or a page that works on a single day | `DATE.field`, `DATE.mount` |
| One day in a table cell | Dates typed row after row, such as expiry dates | `DATE.cell`, `DATE.mount` |

```js
const pops = document.getElementById("pops");         // an empty div at the end of the body
const today = new Date();

const s = { start, end };
holder.innerHTML = PERIOD.field("period", "Date");    // the field, 288px wide
const p = PERIOD.mount({ id: "period", pops, today, max: 90, last: today,
  get: () => s, set: (a, b) => { s.start = a; s.end = b; p.update(); } });

let day = null;
form.innerHTML = DATE.field("due", "Delivery date");  // 176px wide. In a cell: DATE.cell("exp-1", "expiry date for Paneer")
const d = DATE.mount({ id: "due", pops, today, first: today, note: "", optional: false,
  get: () => day, set: x => { day = x; } });          // x is null when the date is cleared
TBL.icons();
```

- **Your page keeps the date.** The picker asks for it with `get` and hands back a new one with `set`. Call `update()` after you change the date yourself.
- **Limits:** `first` and `last` are the earliest and latest day. `max` is the longest range, in days. Days outside go grey, so there's no error message afterwards. On a list filter, set `last` to today.
- **Say why** with `note` when most of the calendar is grey: "Closing stock is for past days only."
- **Quick picks** in the range: Today, Yesterday, Last 7 days, Last 30 days, This month, Last month. "Last 7 days" means today and the 7 days before it, the same as the live product.
- **Picking applies at once** and closes the calendar. No Apply button.
- **In a cell** the user can type or pick. Typed dates are day first: 4 Jan 2027, 4 jan 27, 04/01/2027 and 4-1-27 all work, and are then written as 4 Jan 2027. A wrong date shows a hint under the field.
- **Optional dates** (`optional: true`) can be cleared. A filter's range never can.
- **Write dates** as 4 Jan 2027, with the month as a word.
- **Keys:** arrows move by day and week, Page Up and Page Down by month (with Shift, by year), Home and End to the ends of the week. Enter picks. Esc closes and goes back to the field.
- If a new date would wipe values the user has typed, ask first with the dialog.
- Never use the browser's own date input. There's no time or month picker yet; ask before making one.

### Stat card and tooltip

```html
<div class="stat"><div class="stat__head"><i data-lucide="wallet" class="icon"></i><span>Outstanding</span></div><div class="stat__value"><span class="money"><span class="money__sym">₹</span>24,560<span class="money__dec">.00</span></span></div></div>
<button class="icon-btn" aria-label="View" data-tip="View"><i data-lucide="eye" class="icon"></i></button>
```

- A card that filters is a `<button class="stat">`, with `is-active` when it's on.
- `data-tip` shows a one-line tooltip above the element on hover and keyboard focus.

## Dialog and toast

Never use the browser's own `confirm()` or `alert()`. They can't be styled.

```html
<div class="dialog-backdrop"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
  <div class="dialog__body"><span class="dialog__icon"><i data-lucide="trash-2" class="icon"></i></span><div><h3 class="dialog__title" id="dlg-t">Delete bill PB-0142?</h3><p class="dialog__text">You can’t undo it.</p></div></div>
  <div class="dialog__foot"><button class="btn btn--ghost btn--sm">Cancel</button><button class="btn btn--primary btn--sm">Delete bill</button></div>
</div></div>
<div class="toast" role="status"><i data-lucide="circle-check" class="icon"></i>Bill PB-0142 deleted</div>
```

The library has only the look, so add the behaviour:

- **Dialog:** the title names the exact thing, and the button repeats the action, not "OK". Focus goes to the main button. Esc, Cancel and a click outside close it.
- **Toast:** shows at the bottom centre and goes away after about 3 seconds. One at a time.

## Entry parts

Tabs, toggle chips, the segmented switch, the filter list, the stepper, the drop zone, the action bar and the one-day calendar are all in the "Entry pages" section of `components.html`. Copy the markup from there. They're the look only, so your code switches the state.

| Part | State is set with |
|---|---|
| Tab | `aria-selected` |
| Chip, segmented switch, calendar day | `aria-pressed` |
| Filter list item | `aria-current="true"`. The count shows entered / total, and a green dot means all entered. |
| Step | `aria-current="step"`, then `is-done` |
| Drop zone | `is-over` while a file is dragged over it |

**The check pill in stock counting** compares the new value with the current one while you type: under 5% "Looks normal" (ok), 5 to 20% "Big change" (warn), over 20% "Possible typo" (err). If the current stock is 0, "New entry" (neutral). The difference beside it is plain text with + or −.

## Table behaviour in code

`TBL.init()` draws the icons and wires every `.tbl-frame[data-live]`. Use it for tables written straight into the HTML. If your code draws the rows, leave `data-live` off and wire each part once:

```js
TBL.sticky(frame);
TBL.select(frame);
TBL.sort(frame, (key, direction) => { /* sort your data, then draw the rows */ });
// after drawing the rows again:
TBL._syncSelect();
TBL.icons();
```

| Call | What it does |
|---|---|
| `TBL.sort(frame, onSort?)` | Sorting. Without `onSort` it sorts the rows on the page, using `data-v` on cells for the value and `data-i` on rows for the original order. |
| `TBL.select(frame)` | Ticks and the bulk bar. Sends a `tbl:select` event with the count. |
| `TBL.sticky(frame)` | Shadows on frozen columns |
| `TBL.expand(frame)` | `.expand-btn` opens and closes the row after it |
| `TBL.groups(frame)` | The lines between column groups. Call it again after drawing rows. |
| `TBL.density(control, frames)` | Row height switch, with `data-density-set` on its buttons |
| `TBL.closePop()` | Closes the open menu |

**Traps**
- Don't redraw the table head when there are tick boxes. `TBL.select` keeps hold of the select-all box, so a redrawn one stops showing the dash. Redraw only the `tbody`.
- Ticks are lost when rows are redrawn. Tick them again yourself if they should stay.
- `TBL._syncSelect()` only knows the last table you wired.
- `TBL.select` looks for both toolbars when you call it, so they must already be there.

## Not final yet: ask Arjun

- There's no red button for delete. Dialogs use the black one.
- Button corners are 6px.
- What a greyed row (`is-muted`) should mean.
- Menus don't take arrow keys (the calendars do), and the dialog doesn't keep keyboard focus inside it.
