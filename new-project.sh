#!/usr/bin/env bash
# Create a new reverse-engineering project from projects/_template.
# Usage: ./new-project.sh <slug>      (slug: lowercase, digits, dashes)
set -euo pipefail

slug="${1:-}"
if [[ ! "$slug" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "usage: $0 <slug>   (lowercase letters, digits, dashes)" >&2
  exit 2
fi

root="$(cd "$(dirname "$0")" && pwd)"
dest="$root/projects/$slug"
if [[ -e "$dest" ]]; then
  echo "error: $dest already exists" >&2
  exit 1
fi

cp -r "$root/projects/_template" "$dest"
today="$(date +%F)"
sed -i "s/<project-name>/$slug/; s/<YYYY-MM-DD>/$today/" "$dest/README.md"
sed -i "s/^## YYYY-MM-DD/## $today/" "$dest/notes/log.md"
echo "created $dest"
echo "next: put target files in $dest/target/ and fill in $dest/README.md"
