# Findings

Tags: **[OBS]** seen directly in the target or at runtime, **[DER]** follows
mechanically from observations, **[INF]** a plausible reading that isn't
proven, **[UNK]** an open question, **[MEAS]** measured on the reference
screenshot.

## navier: light "engineering" section of https://navier.ai/

Deliverables: `design/navier/{tokens.json, DESIGN.md, schematic.html}`.

### F-001 Colour system is warm grayscale driven by CSS custom properties
- [OBS] `:root,.theme-light` defines `--bg #f7f7f6`, `--fg #1c1c1a`, `--fg-2 #5e5e5a`, `--fg-3 #6b6b66`, `--line #1c1c1a17`, `--line-2 #1c1c1a29`, `--sim-accent #1f6fd1`. Evidence: `evidence/navier/tokens.source.css`.
- [MEAS] The screenshot's background, ink, muted text and divider (`#d4d4d2`) match these values exactly.

### F-002 Typography is Inter only, with weight 500 headings and negative tracking
- [OBS] `--font-display` and `--font-body` are both `"Inter", system-ui`. Inter 300–600 is loaded by an `@import` from Google Fonts at stylesheet offset 0. Berkeley Mono is the mono font.
- [OBS] `.ed-h2`: `clamp(28px,2.6vw,42px)`, 500, lh 1.1, −0.028em. `.ed-body`: `clamp(16px,1.1vw,19px)`, lh 1.6.
- [MEAS] The screenshot viewport is ≈1917 CSS px at 1×, cropped ~3px on the left. The calibrated rebuild matches line widths, divider rows and the button box. Evidence: `evidence/navier/calibration-compare.png`.

### F-003 The background animation is a WebGPU particle flow field
- [OBS] Component `qm` in `Layout-CDvnn3Nk.js` (exported as `i`) draws it. HomePage passes `color=[.06,.04,.02,.19]`. There are 28k particles (8k on mobile), speed 9e-4, a sum-of-sines field, and mouse repulsion with r = 0.07. It is drawn with `line-list` and cleared every frame. Evidence: `evidence/navier/flow-field.component.min.js`.
- [OBS] A CSS mask fades the layer to 15% behind the copy (`gutter+56rem` → `gutter+68rem`).
- [MEAS] The darker tones on the right side are exactly the stroke stacked 1×, 2× and 3× (`#cccbc9`, `#a8a7a4`, `#8b8986`). [INF] So the texture is stipple whose density follows the flow; nothing draws lines.
- [OBS] There is no fallback. Without WebGPU, or with reduced motion, the section is plain paper.

### F-004 The WebGL2 port reproduces the texture
- [DER] The CPU-advected WebGL2 port in `schematic.html` produces the same three stacking tones as the reference.
- [MEAS] Right-side particle coverage: reference 1.09%, rebuild 0.74% (headless, after an 8s warm-up). [UNK] The gap is probably the field's phase and how long it has run (streamlines tighten over time), but this hasn't been confirmed. To confirm, compare against a frame captured from the live page in your own Chrome.

### F-005 REA has no style inspection
- [OBS] REA's browser provider captures DOM, resources, scripts and screenshots, but no CSS: no computed styles, stylesheet text or fonts (`rea/docs/guides/web/browser-observation.md`).
- [OBS] navier.ai returns 403 to the `HeadlessChrome` user agent. Plain curl gets 200. Evidence: `evidence/navier/rea-inspect-web-page.403-headless.json`.
- [INF] A read-only `inspect-web-styles` capability would cover this kind of project. It would use the CDP `CSS` domain (computed style per selected node, stylesheet text, platform fonts) and run against the user's own browser. This is a candidate custom feature for the fork.

## paraview: ParaView 4.1 view-manipulation icons and layout

Deliverables: `design/paraview/{tokens.json, DESIGN.md, schematic.html, icons/}`.

### F-101 The view controls come from four source owners
- [OBS] Camera toolbar comes from `pqCameraToolbar.ui` (9 actions). Axes toolbar comes from `pqAxesToolbar.ui` (4). Per-view title-bar tools come from `pqStandardViewFrameActionGroup.cxx`. Split, maximize and close come from `pqViewFrame.cxx`. Evidence: `evidence/paraview/action-map.json`.
- [MEAS] All 13 toolbar icons match the screenshot in source order at a 34px pitch (`evidence/paraview/icon-match.json`). Title-bar icons match by eye at 16px on a 22px pitch.

### F-102 ParaView's axis colour code is X red, Y yellow, Z green
- [OBS] Facing-square fills are `#ff3300`, `#ffc611` and `#8cc641`. The square sits where the arrows start, so each ± pair is mirrored. The arrows follow the right-hand rule with ParaView's preset view-ups (Z up for the ±X and ±Y presets, Y up for ±Z).
- [DER] The rebuilt scene in `schematic.html` reproduces the icon layout for +X (Z up, Y left) and +Z (Y up, X left).

### F-103 The icons use a pixel-art Tango-lineage style
- [OBS] Khaki outline `#6f7059`, top-to-bottom gradient fills, cylinder-shaded 3px shafts, an aliased pixel font for labels. There is no consistent safe margin.
- [MEAS] Hue shares: green 36.7%, khaki 32.4%, yellow 12.2%, red 9.6%, olive 5.9%, black 2.8%, blue 0.4% (`evidence/paraview/icon-palette.json`).

### F-104 Open questions
- [UNK] In the screenshot the 16px title-bar icons look lighter and lower in contrast than a plain 24→16 downscale. The cause is unknown: possibly the Qt scaling filter, the style, or the screenshot's resampling.
- [UNK] The render-view gradient (`#030329` → `#51566d`) looks like ParaView's default Background2/Background colours. I haven't checked this against the source.

## solidworks: SOLIDWORKS top bar (title row, CommandManager, tabs, heads-up toolbar)

Deliverables: `design/solidworks/{tokens.json, DESIGN.md, schematic.html}`. The software is closed source, so everything is [MEAS] or derived from measurements. The icon art is © Dassault and stays as local crops only.

### F-201 There are four bands with measured geometry
- [MEAS] Title row 48px, then rule `#c2c2c2`. CommandManager 110px, then rule `#959396`. Tab strip 31px. The heads-up toolbar floats in the graphics area. Group separators sit at x 360/715/1014/1154/1236. Evidence: `evidence/solidworks/layout.js`.
- [MEAS] There are three button types: large (icon over a 2-line centred label), a 3-row stack (36px pitch, label to the right), and split (a large button plus a caret centred at y≈145).

### F-202 The UI text is Segoe UI at about 16.2px
- [DER] 12px ascender ink ÷ 0.740em. Rebuilt labels land within ±1px; wide-letter words run up to +4px wide. The active tab is bold (ink density 0.63 against 0.44–0.47).

### F-203 Icon colour semantics are a tendency, not a rule
- [MEAS] The blue is a single hue (≈199°, saturation 0.43): ramp `#8dc1dd → #314d61`. Boss icons average 52% blue and cut icons 23%, but they overlap (Boundary Boss 0%, Revolved Cut 39%).

### F-204 Caveats
- [UNK] The Instant3D icon is hidden by a screen-recorder overlay. The UI scale is unknown (≈1.35× if the default 9pt font is in use). Colours are approximate because the frame is video-compressed.
- Corrected during verification: the heads-up toolbar order (there is no "Dynamic annotation" button), tab padding (9–19px, not constant), the search border and placeholder colours, and the boss/cut "rule", downgraded to a tendency.

## flow3d: FLOW-3D parameter pane and sidebar

Deliverables: `design/flow3d/{tokens.json, DESIGN.md, schematic.html}`. Closed source, but the captures are lossless at 100% scale, so colours are exact. Icon art stays as local crops.

### F-301 The chrome is Qt's native Windows 10 style plus three FLOW-3D additions
- [MEAS] Face `#f0f0f0`, tab page `#f9f9f9`, tabs `#f3f3f3`, edges `#e5e5e5`. Line edits have the Windows 10 dark bottom edge `#838383`. FLOW-3D adds the dock title (`#006dc3` with `#0078d7`/`#005ca5` lines), the light-blue `#add8e6` sidebar edges and rules, and the icon set.

### F-302 Sidebar: 52px, 32px icons at a 38px pitch, four groups
- [MEAS] Group rules are double `#add8e6` lines at y 373/435/789 (Fluids capture). [INF] Group 1 is the nine setup pages, in the bottom-tab order. [UNK] The group-3 tool names are unknown.

### F-303 The pane is built from label/field/unit rows and containers
- [MEAS] Row pitch 26px (Initial Conditions) and 27–29px (Fluids page). Disabled fields lose the dark bottom edge. Summary bars hold the only bold text.

### F-304 The font is Tahoma 8pt, not Segoe UI (corrected)
- [DER] Width fit, glyph-shape correlation and the 13px wrapped-label pitch all point to Tahoma 8pt, Qt 5's "MS Shell Dlg 2" default. The rebuild places text within ±2px. Evidence: `evidence/flow3d/font-identification.md`.
- [MEAS] The Fluids rebuild matches 96.6% of reference pixels exactly. The sidebar and empty page are 99%+ identical.
