# ui-design

| Field | Value |
|---|---|
| Target | Multiple front-end UIs (live websites + screenshots); one sub-folder per target |
| Platform / format | Web pages (HTML/CSS) and raster screenshots |
| Source of target | navier: public pages and assets from https://navier.ai/ (curl, 2026-11-18) and the user's screenshot. paraview: Kitware/ParaView v4.1.0 source (BSD-style) and the user's screenshot. solidworks: the user's screenshot only (closed source; the icon art stays in target/). flow3d: three lossless captures from the user (closed source; icons stay in target/) |
| SHA-256 | per target in `evidence/<target>/MANIFEST.sha256` |
| Authorization | Design study of publicly served pages, for reference. No access controls bypassed. Outputs are for internal reference, not for cloning a brand. |
| Started | 2026-11-18 |
| Status | navier, paraview, solidworks and flow3d delivered, awaiting review |

## Goal

Extract each UI's visual design (style, color, typography, spacing, shape, elevation, texture, motion) in three forms:

1. `design/<target>/tokens.json`: design tokens (W3C DTCG format)
2. `design/<target>/DESIGN.md`: written spec of roles, usage rules and texture notes
3. `design/<target>/schematic.html`: visual board used to check the capture against the original

Work progressively: capture, then literal extraction, then visualization, then cross-target comparison.

## Layout

- `target/` — original binaries/inputs. **Never committed.** Treat as read-only.
- `snapshots/` — `rea --snapshot` files. Local only (not committed).
- `evidence/` — exported Evidence (`--evidence_output`) that backs findings.
- `notes/findings.md` — conclusions, each tagged and linked to evidence.
- `notes/log.md` — dated working log: commands run, dead ends, open questions.
- `scripts/` — helper scripts for this target (Frida, extraction, diffing…).
- `rebuild/` — any reimplementation or proof-of-concept derived from the findings.
- `design/<target>/` — tokens.json, DESIGN.md, schematic.html per target.

Within `target/`, `snapshots/` and `evidence/`, each target has its own `<target>/` sub-folder.

## Summary

| Target | Section | Deliverables | Status |
|---|---|---|---|
| navier | light “engineering” section of navier.ai | `design/navier/` | awaiting review |
| paraview | ParaView 4.1 view-manipulation icons and layout | `design/paraview/` | awaiting review |
| solidworks | SOLIDWORKS top bar: icons and layout | `design/solidworks/` | awaiting review |
| flow3d | FLOW-3D parameter pane + sidebar | `design/flow3d/` | awaiting review |

See `notes/findings.md`.
