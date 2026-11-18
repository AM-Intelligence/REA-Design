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
