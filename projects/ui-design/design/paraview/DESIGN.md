# ParaView 4.1: icon system and view-manipulation layout

Source: Kitware/ParaView tag **v4.1.0**. The reference screenshot is build
`4.1.0-612-g5347e18`, and every view icon in it matches the v4.1.0 artwork in
the same order. Tokens: [`tokens.json`](tokens.json). Visual check:
[`schematic.html`](schematic.html). Icons: [`icons/`](icons/) (ParaView License
v1.2, BSD-style, see `icons/LICENSE-ParaView.txt`). Evidence:
`../../evidence/paraview/` (`action-map.json`, `icon-palette.json`,
`icon-match.json`).

Evidence tags: **[OBS]** read from source or icon pixels, **[MEAS]** measured on
the screenshot, **[DER]** calculated from those, **[INF]** my interpretation.

---

## 1. Character

[INF] This is the 2008–2014 open-desktop icon idiom (Tango and GNOME 2
lineage), adapted for science software:
- small raster icons hand-placed pixel by pixel, with soft vertical gradients
  and a 1px darker outline round every shape;
- a muted **khaki-gray** for structure (outlines, cameras, cursors, marquees);
- **green** for action and **red** for points or undo;
- the X/Y/Z colour code repeated wherever geometry is involved.

The icons are dense and literal. Each one shows the object (camera, cube,
triangle, points) together with what you do to it (arrow, magnifier, cursor).

## 2. Where the view controls are

| Zone | Contents (left → right) | Icon size | Pitch | Source |
|---|---|---|---|---|
| **Camera toolbar** (main window, row 2) | Reset · Zoom To Data · Zoom to Box · +X · −X · +Y · −Y · +Z · −Z | 24px | 34px [MEAS] | `pqCameraToolbar.ui` |
| **Axes toolbar** (row 2) | Show Orientation Axes · Show Center · Reset Center · Pick Center | 24px | 34px | `pqAxesToolbar.ui` |
| **Render-view title bar** (each view) | Camera Undo · Camera Redo · **"3D"** text toggle · Adjust Camera · Select Cells On · Select Points On · Select Cells Through · Select Points Through · Cells With Polygon · Points With Polygon · Select Block | 16px (24px art scaled) | 22px [MEAS] | `pqStandardViewFrameActionGroup.cxx` |
| **Chart-view title bar** | toggle / minus / plus selection modifiers · polygon · rectangle | 16px | 22px | same |
| **View-frame buttons** (right of each title bar) | Split Horizontal · Split Vertical · Maximize · Close | 12px glyph in a 22px framed button | 22px | `pqViewFrame.cxx` |
| **Active view** | 2px `#0000ff` rectangle round the view | n/a | n/a | `pqViewFrame` `PEN_WIDTH 2`, `QColor("blue")` |

Layout rules
- [OBS] Main toolbars use `layout()->setSpacing(0)`. The 34px pitch is the
  QToolButton's own padding around a 24px icon. [MEAS] Toolbar rows are 38px
  tall with 1px rules between them. Each toolbar starts with a 6px dotted
  grip, and groups are separated by 6px dotted separators.
- [OBS] Main-window placement: the camera toolbar sits right after the
  representation selector, and the axes toolbar follows it. The "global"
  view controls are therefore in one cluster.
- [OBS] Controls that act on one view (camera history, interaction mode,
  selection) live **in that view's title bar**. Global camera presets live
  in the **main toolbar** and act on the active view, which is marked by the
  blue border.
- [OBS] Two- and three-state modes (3D/2D) are shown as **text** ("3D")
  instead of an icon.
- [OBS] Disabled states have no artwork of their own. Qt generates them by
  desaturating and lightening the icon (see Redo, Reset Center and Select
  Block in the screenshot).

## 3. Icon anatomy

### Axis code: X red, Y yellow, Z green [OBS]
| Axis | Fill | Bevel top / bottom / right | Shaft gradient |
|---|---|---|---|
| X | `#ff3300` | `#bd4e28` / `#ae5431` / `#e13f12` | `#fe4010 → #ff7f5f` |
| Y | `#ffc611` | `#ba9c33` / `#a7913b` / `#d6ad25` | `#fec610 → #ffd85b` |
| Z | `#8cc641` | `#7f9e4c` / `#7c964e` / `#86b446` | `#75d047 → #ace390` |

Unlike the common XYZ = RGB, ParaView uses red, yellow, green. The
orientation-axes icon uses the same code.

### View-direction icons (±X, ±Y, ±Z)
- [OBS] The axis you look along is drawn as a **7×7 bevelled square**: a 5×5
  fill with darker top and bottom rows and a slightly darker right column.
  It reads as the axis pointing straight at you, or straight away.
- [OBS] The two screen axes are **arrows** in their own colours, pointing in
  their real screen directions (right-handed). Example: on +X, Z points up
  (green) and Y points left (yellow).
- [OBS] A **pixel-font label** (`+X`, `−Y` …) in `#555542`, about 5px tall
  and aliased, fills the empty top corner. The square sits where the two
  arrows start: bottom-right when the horizontal screen axis points left
  (+X, −Y, +Z), bottom-left when it points right (−X, +Y, −Z). So the + and −
  icons of each pair are mirror images.
- [OBS] Arrow shafts are **3px tall, shaded like a cylinder**: a saturated
  centre row with muted, darker edge rows, and a lengthwise lighten toward
  the tail. The arrowheads are stepped 7px wedges.

### Shared motifs [OBS]
| Motif | Meaning | Used in |
|---|---|---|
| Green circle with a white magnifier | zoom | Zoom To Data, Zoom to Box, Adjust Camera |
| Black or khaki cursor arrow | pick / interactive mode | Pick Center, all selection icons |
| Dotted square marquee (khaki) | screen-space selection region | Select On/Through, Zoom to Box, Select Block |
| Dotted polygon marquee (deep green `#1b3d0e`) | polygon selection | Polygon cells/points |
| Green triangle | a **cell** | Select Cells … |
| Red dots | **points** | Select Points … |
| Green 3D box (frustum) | "through": selection by depth | Select … Through |
| Circular arrow with a yellow dot | centre of rotation | Show/Reset/Pick Center |
| Khaki camera with a red ↶ or green ↷ | camera history | Camera Undo / Redo |
| Four arrows out of a frame | fit / reset camera | Reset Camera |

### Construction rules
- [OBS] 24×24 RGBA PNGs, with 16px and 12px variants where the frame needs them.
  [OBS] There is no consistent safe margin: many icons bleed to the canvas edges.
- [OBS] Every shape has a 1px outline in khaki-gray (`#6f7059`, the most
  common opaque pixel), or in a warm khaki (`#796b52`) next to red and yellow.
- [OBS] Gradients run top-light to bottom-dark on fills (`#b1dd9c → #6fbd44`
  on green).
- [MEAS] Palette share of opaque pixels across the 23 view icons: green
  36.7%, khaki/neutral 32.4%, yellow 12.2%, red 9.6%, olive 5.9%, black 2.8%,
  blue 0.4% (the eye only). From `evidence/paraview/icon-palette.json`.
- [INF] Hue roles: **green = act / do / include**, **red = points / undo /
  X**, **yellow = centre / Y**, **khaki = structure**. Black appears only for
  glyphs (the letter D, the pick cursor).

## 4. Chrome

- [MEAS] The window, toolbars and title bars are flat `#efefef`, the GTK
  "Ambiance" era Qt style. Rules are about 1px of `#c7c7c7`.
- [OBS] The active view has a 2px pure-blue `#0000ff` border. It is the only
  saturated colour in the chrome, so selection is unmistakable.
- [MEAS] The view-frame buttons are framed 22px squares with a 12px glyph.
  Split H shows two columns, Split V two rows, then the platform
  maximize and close glyphs.

## 5. Reuse notes

- The icons are BSD-style licensed. Reuse with attribution is allowed; keep
  `icons/LICENSE-ParaView.txt`.
- The ideas that carry over best to a new icon set: the view-direction
  grammar (square for the facing axis, arrows for screen axes); the
  cell = triangle, point = dot semantic; marquee style encoding the selection
  kind; and putting per-view tools inside the view frame.
- For a modern set, keep the grammar but redraw it as a 1.5px stroke on a
  vector grid. Keep the axis colours for consistency with ParaView users'
  expectations.
