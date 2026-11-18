# <project-name>

| Field | Value |
|---|---|
| Target | <app / binary / site name and version> |
| Platform / format | <e.g. macOS arm64 Mach-O, Electron app, .NET assembly, web bundle> |
| Source of target | <where it came from; how to re-acquire it> |
| SHA-256 | <digest of each file in target/> |
| Authorization | <why this analysis is permitted: own software, license terms, CTF, research scope> |
| Started | <YYYY-MM-DD> |
| Status | <scoping / analysing / rebuilding / done> |

## Goal

<The analyst question. What do we want to understand or reproduce?>

## Layout

- `target/` — original binaries/inputs. **Never committed.** Treat as read-only.
- `snapshots/` — `rea --snapshot` files. Local only (not committed).
- `evidence/` — exported Evidence (`--evidence_output`) that backs findings.
- `notes/findings.md` — conclusions, each tagged and linked to evidence.
- `notes/log.md` — dated working log: commands run, dead ends, open questions.
- `scripts/` — helper scripts for this target (Frida, extraction, diffing…).
- `rebuild/` — any reimplementation or proof-of-concept derived from the findings.

## Summary

<Filled in as findings stabilise. Keep it short and point to notes/findings.md.>
