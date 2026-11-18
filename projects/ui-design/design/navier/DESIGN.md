# navier.ai: light "engineering" section

Source: `section.ed-sec.engineering` on https://navier.ai/ (fetched 2026-11-18).
Tokens: [`tokens.json`](tokens.json). Visual check: [`schematic.html`](schematic.html).
Evidence: `../../evidence/navier/`. The reference screenshot is `../../target/navier/reference-light-section.png`.

Evidence tags: **[OBS]** read from production CSS/JS, **[DER]** calculated
from it, **[MEAS]** measured on the reference screenshot, **[INF]**
my interpretation.

---

## 1. Character

[INF] The section is technical and editorial: warm paper, warm ink, no colour
accent, near-square controls and generous spacing. All the visual richness
comes from one background: a faint field of particles that suggests fluid flow
(Navier–Stokes, which the company name refers to). The interface stays
monochrome so the simulation stands out.

## 2. Colour

The light theme is grayscale with a slight warm cast. Each neutral has a little
more red and green than blue, so the page reads as paper, not as a screen.

| Role | Token | Value | Notes |
|---|---|---|---|
| Background | `--bg` | `#f7f7f6` | [OBS] [MEAS] matches the screenshot exactly |
| Text / headings / button fill | `--fg` | `#1c1c1a` | [OBS] [MEAS] never pure black, except the hover state `#000` |
| Secondary text | `--fg-2` | `#5e5e5a` | [OBS] [MEAS] list descriptions |
| Tertiary text | `--fg-3` | `#6b6b66` | [OBS] |
| Hairline | `--line` | `#1c1c1a` at 9% | [OBS] |
| Divider | `--line-2` | `#1c1c1a` at 16%, which renders as `#d4d4d2` | [OBS] [MEAS] |
| Surface | `--bg-2` | `#efefec` | [OBS] |
| Raised surface | `--bg-3` | `#ffffff` | [OBS] |
| Link accent | `--sim-accent` | `#1f6fd1` | [OBS] the only saturated colour, used for inline links |
| Selection | `--selection-bg` | `#e3e3e0`, with ink text | [OBS] |

Rules
- [OBS] Lines and dividers are always ink at low opacity, never a separate
  gray. Keep that relationship if the paper colour changes.
- [OBS] The primary button is solid ink with white text and a 2px radius. On
  hover it turns pure black over 200ms.
- [INF] Treat colour as a scarce resource. The only chromatic elements on
  the page are the link blue and the mono eyebrow gradient
  (`#a0720b → #c4502f → #8a45c9 → #3150d6`).

## 3. Typography

[OBS] One family does everything: **Inter**, loaded from Google Fonts at
weights 300, 400, 500 and 600. Display and body share it (`--font-display` =
`--font-body`). Hierarchy comes from size, weight 500 and tight negative
letter-spacing, not from switching typefaces. **Berkeley Mono** is the mono
companion (captions, eyebrows). It is a commercial font.

| Style | Size (fluid) | Weight | Line height | Letter-spacing | Colour | Max width |
|---|---|---|---|---|---|---|
| H2 `.ed-h2` | `clamp(28px, 2.6vw, 42px)` | 500 | 1.10 | −0.028em | ink | 26ch, `text-wrap: balance` |
| Body `.ed-body` | `clamp(16px, 1.1vw, 19px)` | 400 | 1.60 | 0 | ink | 58ch |
| List row | `clamp(16px, 1.05vw, 18px)` | 400; lead-in 500 | 1.50 | 0 | graphite; lead-in ink | 88ch |
| Button | `clamp(15px, .85vw, 17px)` | 500 | 1 | 0 | white on ink | n/a |
| Caption (mono) | 12px | 400 | 1.5 | 0 | graphite | n/a |

- [MEAS] The screenshot was taken at a viewport of about **1917 CSS px at 1×**
  and is cropped about 3px on the left. At that width the button is
  46px (2.4vw), the body text is 19px (capped) and the gutter is 80px (capped).
  A rebuild at those values matches the reference line widths, divider rows
  (380, 471, 562) and button box (77–284 × 46) exactly. See
  `evidence/navier/calibration-compare.png`.
- [OBS] The list rows open with a run-in bold phrase:
  `<strong>Title.</strong> Description.`. The lead-in is ink at weight 500.
  The description is graphite at weight 400. This two-tone sentence is a
  signature pattern of the section.
- [OBS] Text is antialiased (`-webkit-font-smoothing: antialiased`).

## 4. Layout and shape

- [OBS] Section padding is `clamp(96px, 10vw, 168px)` vertical and the gutter
  is `clamp(20px, 4.5vw, 80px)`. Consecutive sections drop the top padding.
- [OBS] The copy column sits on the left. The list has a top border on every
  row plus a bottom border on the list itself, so dividers sit both above and
  below the rows. Row padding is 18px.
- [OBS] Vertical rhythm: H2, then 20px, body, then 44px, list, then 44px, button.
- [OBS] Buttons have a 2px radius and are 44–52px tall. Cards elsewhere on the
  site use an 18px radius. The section has no shadows anywhere.

## 5. Background animation: flow field

This is what makes the section distinctive. [OBS] The full source is in
`evidence/navier/flow-field.component.min.js`.

**Mechanism**
1. [OBS] **28,000 particles** (8,000 on screens 767px wide or narrower) are
   placed at random in normalised [0, 1]² space.
2. [OBS] Each frame a WebGPU compute shader moves each particle along a
   time-varying **sum-of-sines vector field**:
   ```
   a = sin(4.1x + 0.18t)·cos(3.3y − 0.12t)·2π
     + sin(1.7x − 0.08t)·sin(5.2y + 0.15t)·0.70
     + cos(7.0x + 3.0y + 0.06t)·0.35
   v = (cos a, sin a) · 0.0009          // t in seconds
   ```
3. [OBS] Each particle is drawn as a **single line segment** from its previous
   position to its current one, 1 device pixel wide with no antialiasing
   (`line-list`). The canvas is **cleared every frame**, so nothing leaves a
   trail.
4. [OBS] Stroke colour is `rgba(0.06, 0.04, 0.02, 0.19)`, a warm brown-black at
   19%, blended with standard src-alpha.
5. [OBS] Particles that leave the box (2% margin) respawn at a
   pseudo-random point.
6. [OBS] **Mouse repulsion:** within a radius of 0.07 the push is
   `(1 − d/r)³ × 0.012` per frame, so a small, sharp clearing follows the
   cursor.
7. [OBS] A **CSS mask** fades the layer to 15% opacity behind the copy column
   (up to gutter + 56rem). It ramps to 100% by gutter + 68rem, so the full
   effect only shows on the right.

**Why it looks the way it does**
- [DER] The step is 0.0009 × canvas width, about 1.6px per frame at 1834px.
  Each particle therefore shows as a speck, not a line.
- [INF] The visible "streamlines" in the screenshot are not drawn lines. They
  appear where the field converges and particles crowd together, so their
  translucent specks stack up. [MEAS] One stroke over paper renders
  `#cccbc9`, two overlapping render `#a8a7a4`, and three render `#8b8986`.
  These are the only darker tones in the image, so the "texture" is 1px
  stipple whose density follows the flow.
- [INF] The field's angle term is multiplied by 2π, so the direction swirls
  through full turns. This creates sinks and saddles where particles
  concentrate into thin curves, like the dark S-curve in the screenshot.
- [OBS] The whole field drifts slowly because the time terms are small
  (0.06–0.18 rad/s). Its large shapes change over tens of seconds.

**Behaviour and accessibility**
- [OBS] It doesn't render under `prefers-reduced-motion: reduce` or when
  `navigator.gpu` is missing (no fallback, just plain paper).
- [OBS] It pauses when off screen (IntersectionObserver). The pixel ratio is
  capped at 2.

## 6. Motion

- [OBS] Copy block: fades from opacity 0 to 1 over **600ms** with easing
  `cubic-bezier(.22, 1, .36, 1)`, once, when 20% of it is in view.
- [OBS] The site-wide variant adds a 12px rise over 450ms with the same curve.
- [OBS] Hover transitions on background, colour and border take 200ms.

## 7. Reuse notes

- Inter (OFL) is free to use. Berkeley Mono needs a licence, so substitute
  JetBrains Mono or IBM Plex Mono.
- The flow-field algorithm is short and generic, but the specific constants
  are Navier's art direction. To reuse the effect in another product, change
  the field coefficients, colour and density so it isn't a copy of their
  signature visual.
- `schematic.html` contains a portable WebGL2 port of the shader that works
  without WebGPU.
