# Workspace rules

The workspace has two parts: the REA tool in `rea/`, a separate git repo, and
the reverse-engineering projects in `projects/`. README.md describes the layout.

## Working on the REA tool (`rea/`)

- Follow `rea/AGENTS.md` and `rea/CONTRIBUTING.md`. They are the source of
  truth for architecture, testing and commit conventions.
- Don't commit to `main`. It mirrors `upstream/main` and only moves by
  fast-forward. Put custom work on a `custom/<topic>` branch made from `main`.
- Use Conventional Commit subjects. Keep each custom branch rebased on `main`
  so it stays easy to rebase onto upstream later.
- Push to `origin`, the fork, and only when the user asks. Never push to
  `upstream`, and never open PRs against morluto/rea unless asked.
- Run commands with the pinned toolchain: `nvm use` inside `rea/`, which
  reads `.nvmrc`.
- When a custom change is general enough to upstream, say so. Don't
  submit it.

## Reverse-engineering projects (`projects/<slug>/`)

- Create projects with `./new-project.sh <slug>`. Keep the template layout:
  `target/`, `snapshots/`, `evidence/`, `notes/`, `scripts/`, `rebuild/`.
- Before analysis starts, fill in the project's README: target identity and
  SHA-256, where the target came from, why the analysis is authorized, and the
  goal.
- `target/` is read-only input. Never modify the original files. Work on
  copies in a scratch location when a tool needs to write.
- Save REA snapshots to `snapshots/` and export the Evidence behind each
  finding to `evidence/`.
- In `notes/findings.md`, tag every claim [OBS], [DER], [INF] or [UNK] and
  cite its evidence. Add dated entries to `notes/log.md` for commands run, dead
  ends and open questions.
- Keep the projects table in the top-level README current.
- Never commit target binaries, snapshots, credentials or extracted secrets.
