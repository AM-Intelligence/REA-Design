# FLOW-3D: parameter pane and sidebar

Source: three lossless captures of the Model Setup workspace at 100% scale
(`target/flow3d/ref-{fluids,mesh,initial}.png`). FLOW-3D is closed source,
but these captures are pixel-exact, so colours are exact values, not
estimates. Tags: **[MEAS]** measured, **[DER]** calculated from
measurements, **[INF]** interpretation, **[UNK]** unknown. Tokens:
[`tokens.json`](tokens.json). Visual check:
[`schematic.html`](schematic.html). It works inside this workspace only,
because the icons are crops of the captures.

> Icon art is © Flow Science. The crops are kept for local study only.

---

## 1. Workspace structure [MEAS]

```
┌─ app tabs (19px): Simulation Manager │ Model Setup* │ Analyze │ Display ────┐
│ sidebar │ ▌Fluids                                            ⧉ ✕ │ ← dock title 22px #006dc3
│ 52px    │ form rows (label / field / unit)                       │
│ icons   │ ┌ tab widget ──────────────────────────────────────┐  │
│ 32px    │ │ Density* │ Viscosity │ Thermal │ …             ▶ │  │
│ @38px   │ │ page #f9f9f9: rows …                              │  │
│         │ └───────────────────────────────────────────────────┘  │
│         │ Gl… │ Ph… │ Fl… │ Ge… │ Mesh* │ Bo… │ Ini… │ Ou… │ Nu… ▶│ ← page tab bar
```

- **App tabs:** 19px, `#f3f3f3`, ~150px wide. The selected tab is `#f9f9f9`.
  Borders are `#e5e5e5`.
- **Sidebar:** 52px wide, `#f9f9f9`, with a 1px **`#add8e6`** (light blue)
  right edge and top edge. A dotted grip sits at the top (y≈24).
- **Dock:** `#f0f0f0` body. The **title bar** is 22px, `#006dc3`, with
  `#0078d7` outer and `#005ca5` inner lines, a white title, and float/close
  glyphs in `#353637`.
- **Page tab bar** at the bottom of the dock: labels are elided to two or
  three letters ("Gl…", "Ph…") except the selected one ("Mesh"), with an
  overflow arrow.

## 2. Sidebar [MEAS + INF]

- 32×32 icons on a strict **38px pitch**, centred in the column (x≈9–10).
- **Four groups**, split by a double 1px `#add8e6` rule. The same colour as
  the sidebar edge ties the rules to the frame.
  1. **Nine setup pages:** Global, Physics, Fluids, Geometry, Mesh,
     Boundaries, Initial, Output, Numerics. [INF] This mapping comes from the
     order matching the bottom tab bar, Gl/Ph/Fl/Ge/Mesh/Bo/Ini/Ou/Nu.
  2. **"F + eye + !"**, with a small ⌄⌄ expander under it.
  3. **Nine tools.** [UNK] Their names aren't visible. They are a curve on
     axes, flow through a stack with a chart, a Σ cube, a list of arrows, an
     arrow through a stack, dispersed spheres, a coil, converging gray
     arrows, and a globe with "!".
  4. **One icon with a ▾ menu** (a sphere with a diagonal line).
- **Icon style:** glossy Aero-era vector art with gradients and soft
  highlights, built on physical metaphors (a beaker on a scale for Fluids, a
  subdivided cube for Mesh, a dial for Initial). Palette shares: blue 40.9%
  (`#155f9b` → `#5c99cb` → `#8cb8e2`), neutral 25.8%, green 14.7%, then
  orange, cyan, yellow, red and magenta accents.

## 3. Parameter pane: layout grammar [MEAS]

- **Rows are label / field / unit.** Labels sit in a left column 9px from
  the dock edge, or +40px inside a tab page. Fields start at a shared x for
  each block, and the unit follows ~6px after the field.
- **Row pitch:** 26px in Initial Conditions, 27–29px on the Fluids tab page.
- **Wrapped labels** ("Reference / temperature") use the font's 13px line
  spacing.
- **Hierarchy comes from containers, not type.** All text is the same
  size, black, regular weight. Structure comes from:
  - an etched separator (`#a0a0a0` over `#ffffff`);
  - tab widgets: Density / Viscosity / …, Global / Regions / Pointers, and
    X / Y / Z-Direction;
  - group boxes: a 1px `#dcdcdc` frame broken by the title, nested 10px deep;
  - tables framed in `#828790` with 38px white headers and `#e5e5e5` lines;
  - **summary bars:** an etched frame with an info icon, a **bold** label,
    and a read-only value field with a bold centred number. This is the only
    bold text.
- **Mesh pane:** a list (selection `#d9d9d9`), an action toolbar (green +,
  red ✕, pencil, copy, info), a mesh-block table with in-cell controls
  (checkbox, eye, cube, colour swatch with an orange ▾, combo), a summary
  bar, a split add▾ toolbar, X/Y/Z tabs holding a mesh-plane table with
  inline spinners, a step-size spin box, and a second summary bar.
- **Initial Conditions pane:** Global / Regions / Pointers tabs. Group boxes
  are Global (x 74–482), Fluid (from y 147), and Scalar concentration (nested
  at x 84). A thin `#858585` scrollbar runs on the right.

## 4. Widgets [MEAS]

| Widget | Size | Construction |
|---|---|---|
| Line edit | 20px | white; top/left `#ececec`, right `#e6e6e6`, **bottom `#838383`**; inner ring `#fefefe`; baseline at +15px |
| Line edit, disabled | 20px | fill `#f0f0f0`; all edges `#ececec`; inner `#fbfbfb`. Loses the dark bottom edge |
| Combo | 21px | `#fdfdfd`; `#d2d2d2`, bottom `#bcbcbc`; thin `#6e6e6e` chevron |
| Push button | 21px | `#fdfdfd`; `#d0d0d0`, bottom `#bababa`; radius ≈3px |
| Checkbox | 13px | `#626262` border, radius ≈2px |
| Tabs | 19px / 21px | unselected `#f3f3f3`; selected `#f9f9f9`, 2px taller, label 1px higher; page `#f9f9f9` framed `#e5e5e5` |
| Tab overflow | 20px | `#e5f3ff` fill, `#cce8ff` edge, black ▶ |
| Group box | n/a | 1px `#dcdcdc` |
| Table / list | header 38px | frame `#828790`, cell lines `#e5e5e5`, selection `#d9d9d9` |
| Spin box | 20px | line edit plus a 14px `#efefef` button column with `#acacac` border |
| Summary bar | 31px | etched `#a0a0a0` + `#ffffff` frame |

[INF] The palette is Windows 10 system chrome: button face `#f0f0f0`, accent
`#0078d7`, the text box's dark bottom edge, and `#cce8ff`/`#e5f3ff` hover
blues. It comes from Qt's native Windows style, with FLOW-3D adding only the
blue dock title, the light-blue sidebar edges and the icon set.

## 5. Type [DER]

- **Tahoma 8pt (10.67px), 13px line spacing.** I first assumed Segoe UI 9pt.
  Checking against the captures disproved that: real text is 7–12% narrower
  than Segoe UI 12px. Rendering candidate fonts against the captures:
  - **Tahoma 11px** fits best: 2.4% width error, glyph-shape correlation
    0.733;
  - Segoe UI does not make the top eight;
  - the rebuilt labels now land within ±2px.

  This matches Qt 5's Windows default font, "MS Shell Dlg 2" 8pt, which maps
  to Tahoma.
- The text is black and rendered with ClearType subpixel antialiasing. The
  coloured glyph fringes come from rendering, not the design.

## 6. Caveats

- The captures crop the app-tab strip and the window edges, so outer
  positions such as "Simulation Manager" are estimates.
- Hover, pressed and focus states are not captured. Only the tab-overflow
  arrow shows the `#cce8ff`/`#e5f3ff` hover blues.
- The group-3 tool names are unknown [UNK].
