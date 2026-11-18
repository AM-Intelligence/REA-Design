# REA workspace

Reverse-engineering workspace built around [REA](https://github.com/morluto/rea).

```
REA/
├── rea/                  REA tool: git clone of the fork Shengfeng233/rea (separate repo)
├── projects/
│   ├── _template/        skeleton copied by new-project.sh
│   └── <slug>/           one directory per target
├── new-project.sh        ./new-project.sh <slug>
├── CLAUDE.md             working rules for the agent
└── README.md
```

This workspace is a git repo of its own for project notes. `rea/` is excluded
from it, and target binaries and snapshots are never committed (see `.gitignore`).

## REA tool (`rea/`)

| Remote | URL | Role |
|---|---|---|
| `origin` | git@github.com:Shengfeng233/rea.git | the fork: push custom work here |
| `upstream` | git@github.com:morluto/rea.git | the original: pull updates from here |

Branches:

- `main` follows `upstream/main` exactly. Don't commit to it.
- `custom/<topic>`: one branch per custom feature, created from `main`.
- `custom/integration`: custom branches merged together. Build this one when
  you need every customization at once.

Sync with upstream:

```bash
cd rea
git fetch upstream
git checkout main && git merge --ff-only upstream/main && git push origin main
git checkout custom/<topic> && git rebase main
```

Toolchain: Node `24.22.1` (`rea/.nvmrc`) through nvm, `npm@11.16.0`.

```bash
cd rea && nvm use && npm ci && npm run build:cached
node scripts/rea.mjs --help
```

## Projects (`projects/`)

```bash
./new-project.sh some-app
```

Each project records the target's identity, the reason the analysis is
authorized, its goal, and findings tagged by evidence level. See
`projects/_template/README.md`.

| Project | Target | Status |
|---|---|---|
| [ui-design](projects/ui-design/) | Front-end UIs (websites + screenshots): design extraction | 4 targets delivered (navier, paraview, solidworks, flow3d) |
