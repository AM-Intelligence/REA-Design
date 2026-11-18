# ui-design

| Field | Value |
|---|---|
| Target | Multiple front-end UIs (live websites + screenshots); one sub-folder per target |
| Platform / format | Web pages (HTML/CSS) and raster screenshots |
| Source of target | <where it came from; how to re-acquire it> |
| SHA-256 | <digest of each file in target/> |
| Authorization | <why this analysis is permitted: own software, license terms, CTF, research scope> |
| Started | 2026-11-18 |
| Status | scoping |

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

<Filled in as findings stabilise. Keep it short and point to notes/findings.md.>
