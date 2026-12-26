# Item On/Off New Design

Billing's Item On/Off flow in the team's new design. Its card is `prototypes/billing-item-on-off-new-design`. The Pantheon version stays in `public/static/item-on-off/billing/`: the two are separate, and a change to one doesn't go into the other unless the request says so.

Written by hand, with no build step. The scripts share one scope and load in this order:

| File | What is in it |
| --- | --- |
| `data.js` | Sample menu, integrations and starting on/off states |
| `flow.js` | What is on or off, and what each action changes |
| `panels.js` | Side panels, pop-ups, the calendar, small menus, messages |
| `page.js` | Draws the page and answers taps |
| `nav.js` | Billing's side panel, top bar, page finder and Koji |
| `style.css` | The whole look. Colours, corners and shadows are the variables at the top |

Rules:

- **This screen doesn't use Pantheon.** Main colour maroon `#721b28`, Inter with its display cut, white page with thin grey lines. On is green, off is red. Don't restyle it to Pantheon.
- Everything a finger taps is at least 44 px high.
- **Keep it airy.** Above the list there are three rows only: title with the page tabs, integrations, search with filters. No explanation strips, no box around a row, one control instead of several buttons. Put new things in a menu or a side panel before adding a row.
- Status is a coloured dot and word with no box around it. Empty cells stay empty.
- Billing's side panel starts folded below 1600 px, because the list needs the width. The person's own choice is remembered.
- Item rows use Off | On buttons. The list of categories and quick sections uses the small switch: green on, red off, amber with the knob in the middle for partly on, where a tap asks which way to go.
- Turning off is one side panel: time first, then variations and places, which stay locked until a time is picked. A pop-up confirms, with an optional reason.
- A brand's stores are chosen one at a time, never several.
- Side panels put the main button first, on the left. Pop-ups put it on the right.
- On phones, panels and menus come up from the bottom and each category folds.
- Sample names only: this repository is public. The six partner logos were approved for this flow; add no others.
- Icons are Reicon (MIT) and the font is Inter (OFL, licence in `assets/fonts/`). Add icons to the sprite in `index.html`.
