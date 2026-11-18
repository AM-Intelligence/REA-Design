# SOLIDWORKS: top-bar icons and layout

Source: one screenshot (`target/solidworks/reference-ui.png`, 2409×1392). It is
a frame from a compressed screen recording of SOLIDWORKS Design (the
3DEXPERIENCE-branded build), Part document, Features tab. SOLIDWORKS is closed
source, so nothing here is read from code. Tags: **[MEAS]** measured on the
screenshot, **[DER]** calculated from measurements, **[INF]**
interpretation, **[UNK]** unknown. Dimensions are in screenshot pixels.
Tokens: [`tokens.json`](tokens.json). Visual check:
[`schematic.html`](schematic.html), which only works inside this workspace
because its icons are crops of the screenshot. Measured geometry:
`../../evidence/solidworks/layout.js`.

> Icon art is © Dassault Systèmes. The crops are kept for local study only.
> Reuse the grammar described here, not the artwork.

---

## 1. Structure (top → bottom)

| Band | y (px) | Height | Background | Contents |
|---|---|---|---|---|
| Title / menu row | 0–47 | 48 | ≈`#f7f7f7` | brand · menus · pin │ Quick Access · document title · Search · account · help · window controls |
| rule | 48 | 1 | `#c2c2c2` | |
| CommandManager | 49–158 | 110 | ≈`#f7f7f7` | command groups separated by vertical rules; collapse chevron at the far right |
| rule | 159 | 1 | `#959396` | darker than the upper rule: it closes the toolbar block |
| Tab strip | 160–190 | 31 | tabs `#d0d0d0`, active = bar colour | Features · Sketch · Surfaces · Weldments · Evaluate · MBD Dimensions · SOLIDWORKS Add-Ins · Command Predictor (Beta) |
| Heads-up view toolbar | ≈196–227 | ≈31 | none (floats over the graphics area) | Zoom to Fit · Zoom to Area · Previous View · Section View · … · View Settings ▾ |

[INF] Each band has a clear job. The title row holds the application and file
commands. The CommandManager holds the modelling commands. The tabs switch the
CommandManager's context. The heads-up toolbar holds view commands, placed
over the model they act on.

## 2. Title / menu row [MEAS]

- **Brand:** the 3DS mark (30×33), the "SOLIDWORKS" wordmark and an italic
  product suffix "Design", all in red. Measured red ≈`#b83b37`, dulled by
  video compression.
- **Menus:** File · Edit · View · Insert · Tools · Window, then a pin. They
  are text-only and spaced with ~13–15px gaps, with no hover chrome in the
  resting state.
- **Divider:** a 2px vertical rule at x 601 separates the menus from the Quick
  Access toolbar.
- **Quick Access:** Home, New▾, Open▾, Save▾, Rebuild, Options▾, Undo▾,
  Redo▾ (disabled), Select. Icons are ~28px. Dropdowns are an icon followed by
  a separate 8×5 caret, 10–14px to its right, with a ~59px pitch for each pair.
- **Document title:** "Spline Bushing.SLDPRT", centred in the free span
  between Quick Access and Search (x≈1462), not in the window.
- **Right cluster:** the Search Commands field (288×38, white, faint 1px border, ≈`#dcdcda`–`#e8e8e8`, placeholder ≈`#646665`, with a command-prompt glyph, magnifier and ▾), a round
  avatar (`#128cec`), help (?), then window controls (minimize, collapse,
  restore, close) at a ~52px pitch.

## 3. CommandManager [MEAS]

**Groups** (separator x): Boss/Base │360│ Cut │715│ Features (fillet,
pattern, rib…) │1014│ Reference Geometry · Curves │1154│ Instant3D │1236│
Bodies (Move/Copy, Combine, Fastening, Split). The separators are ≈2px light
rules (≈`#e2e0e2`, the first one darker) running the full height, y 50–157.

**Button types**
1. **Large button:** an icon (~28px) centred above a label of up to 2 lines,
   also centred. The label baselines are at y 102 and 123.5 (21.5px pitch). The
   button's width follows the longer line.
2. **Stack:** three small buttons at a 36px row pitch (baselines 73 / 109 /
   145). Each has an icon plus a left-aligned label ~5px to the right of the
   icon. [MEAS] Stack icons are the same size as large-button icons; only the
   label position differs.
3. **Split button:** a large button with an ≈10×4px dark caret centred under
   the label at y≈145, which is a third "line". Used by Hole Wizard, Fillet,
   Linear Pattern, Reference Geometry, Curves and Fastening Feature.
4. **Disabled:** the label is ≈`#b5b8b5` and the icon is washed to very light
   gray (Combine).
5. **Collapse chevron** (^) at the far right, near the bottom of the row.

[INF] The groups follow the modelling order: add material, remove material,
modify, construct, interact, then multibody operations. Within a group the
large buttons come first and the stacks follow.

## 4. Tab strip [MEAS]

- Inactive tabs are `#d0d0d0` with 1px dividers (median ≈`#a7a6a7`). Tabs are
  sized to their text, with side padding that grows on longer tabs (9–10px on
  Features, 12–13px on MBD Dimensions, 15–19px on Command Predictor).
- The **active tab** ("Features") uses the bar colour, **bold** weight (ink
  density 0.63 against 0.44–0.47 for inactive tabs), and no top rule, so it
  reads as part of the CommandManager above it.
- The tabs sit **below** the CommandManager. In SOLIDWORKS the tabs choose
  the command set, but they sit under it, unlike the ribbon-tabs-on-top
  convention.

## 5. Heads-up view toolbar [MEAS]

- Centred over the graphics area at the top. It has no background; the icons
  float on the viewport gradient (≈`#e6e3e6` at the top).
- Icons are ~30px at a 35–36px pitch. Dropdown items carry an 8×4 caret
  centred vertically to the right of the icon.
- Order: Zoom to Fit, Zoom to Area, Previous View, Section View, View
  Orientation▾, Display Style▾, Hide/Show Items▾, Edit Appearance, Apply Scene▾,
  View Settings▾. That is 10 items, with carets on 5 of them.
- The document window controls (tile left, tile right, minimize, restore,
  close) sit right-aligned in the same strip, at x 1652–1814.

## 6. Icon language [MEAS + INF]

- **Two-tone semantics:** **steel blue = the feature or result**,
  **white/light gray = the existing part or context**, with dark outlines
  (≈`#494a47`).
  - [INF] Boss icons tend to draw the added material in blue on a white base.
    Cut icons tend to draw a white block with a blue cavity.
  - [MEAS] This is a **tendency, not a rule**. Mean blue share is 52% for the 5
    boss icons against 23% for the 4 cut/hole icons, but they overlap:
    Boundary Boss is 0% (all white and gray), and Revolved Cut is 39%, close to
    Extruded Boss at 46%. Context icons range from 0% (Options, New) to 65%
    (Undo). Per-icon values are in `evidence/solidworks/icon-palette.json`.
- **Blue ramp:** `#8dc1dd` (highlight) → `#76afbc` → `#59889f` → `#346b83` →
  `#314d61` (shadow). That's one hue, ≈199° at ≈43% saturation, used as a
  glossy top-light gradient.
- **Form:** pseudo-isometric solids with soft shading and 1–1.5px outlines.
  Each icon shows the operation's result, not a tool metaphor.
- **Exceptions with meaning:** the Hole Wizard's orange wand (wizard), the
  traffic light for Rebuild, the multicolour ball for Appearance, the black
  move arrows on Move/Copy, and a red brand mark.
- **File and app icons** (Home, New, Open, Save, Select) use the same blue and
  white palette in a flatter, outlined style.

## 7. Type [DER]

- **Segoe UI ≈16.2px** for menus, labels, tabs and the title. The 12px
  ascender ink divided by Segoe UI's 0.740em ascender gives this size.
  Rebuilt labels land within ±1px of the reference; words with wide letters
  ("Window", "Intersect") run up to +4px wide because the renderers differ.
- Labels use the font's natural 1.33 line height (21.5px).
- If SOLIDWORKS used the default 9pt (12px) UI font, the screenshot's
  effective UI scale is ≈1.35×. [UNK] The actual DPI and scale are not known.

## 8. Caveats

- [UNK] The **Instant3D** icon is hidden under a black circle with ×. This is
  almost certainly the screen recorder's overlay, not SOLIDWORKS UI, so it is
  excluded and shown as a placeholder in the schematic.
- The frame is video-compressed. Neutrals carry faint chroma tints, and
  saturated colours (logo red, icon blue) are dulled. Treat the colours as
  close approximations.
- Hover, pressed and checked states are not visible in a single still.
