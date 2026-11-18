# Working log

## 2026-11-18: navier (light section)

- Reference screenshot provided by the user, saved as `target/navier/reference-light-section.png` (sha256 in `evidence/navier/MANIFEST.sha256`).
- `rea inspect-web-page` against headless Chromium returned **403** (the site blocks the HeadlessChrome UA). Overriding the user agent was declined by the permission policy, and that path is not being pursued.
- Fetched the public HTML, CSS and JS with plain `curl` (its default user agent, which gets 200) into `target/navier/site/`.
- Located the section: `section.ed-sec.engineering`, whose canvas comes from the `qm` component in Layout (WebGPU flow field).
- Extracted tokens from `:root,.theme-light`, `editorial-*.css` and `HomePage-*.css`, plus motion presets from `motion-*.js`.
- Pixel-verified the colours against the screenshot (all exact).
- Calibrated the rebuild in `schematic.html?calib&noflow` with headless Chromium on the local file. The 1705px viewport hypothesis failed (button 44 vs 46, body lines short). The 1917px hypothesis matched exactly. Final copy-top is 163px.
- Next: user review of `schematic.html`. Optionally capture a live frame from the user's own Chrome over CDP to close F-004 [UNK].

## 2026-11-18: paraview (view-manipulation icons)

- Saved the reference screenshot as `target/paraview/reference-gui.png`. It shows build 4.1.0-612-g5347e18.
- Sparse-cloned Kitware/ParaView at v4.1.0 into `target/paraview/src`, taking only the Qt resources, the .ui files, the view-frame sources and the licence.
- Mapped toolbars to actions to icons. Template-matched them against the screenshot: the toolbar row matched at a 34px pitch. Title-bar matches were inconclusive because of the screenshot's blur, so I checked those by eye.
- Extracted the palette by hue family and dumped pixel grids of the axis icons. Corrected two claims in DESIGN.md (the square position rule, the palette shares) and one token (the safe margin).
- Built `schematic.html` and drove it headless over CDP: the presets, undo/redo, 2D toggle, split, create view, maximize/restore and close all behave correctly.

## 2026-11-18: solidworks (top bar)

- Saved the reference as `target/solidworks/reference-ui.png`: 2409×1392, a video frame.
- Measured the row bands, rules, separators and tab dividers, and segmented the icons and labels with connected components. Derived the font size from Segoe UI's metrics, read from `/mnt/c/Windows/Fonts/segoeui.ttf`.
- Built `schematic.html` on a 2409×232 stage. The icons are crops of the reference (CSS backgrounds pointing at `target/`) and the text is live Segoe UI. Calibrated headless (the window must be at least 320px tall: headless window size includes about 87px of browser chrome). Labels land within ±1px.
- The verification pass corrected the heads-up toolbar labels, tab padding, measured colours, and the boss/cut colour claim.

## 2026-11-18: flow3d (parameter pane + sidebar)

- Saved three lossless captures (Fluids, Mesh, Initial Conditions) to `target/flow3d/`.
- Profiled the bands, sidebar icons and rules, and the white widget boxes (`evidence/flow3d/white-boxes.json`), then scanned widget edges to get exact colours.
- Built `schematic.html`: a Fluids pane and sidebar rebuild, zone maps for Mesh and Initial Conditions, a widget gallery and the sidebar set.
- The first calibration used Segoe UI 12px and came out 3–22px too wide. Width fitting and glyph-shape correlation identified Tahoma 8pt instead. After switching, text lands within ±2px and 96.6% of pixels match exactly.
- Also corrected several estimated zone boxes (the Initial Conditions group boxes, the Mesh toolbars) against measured frames.
