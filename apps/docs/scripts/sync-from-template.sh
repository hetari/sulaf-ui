#!/usr/bin/env bash
# Pull selective files from shadcn-docs-template into apps/docs.
# Never overwrites Sulaf-owned landing, content, or config (see UPSTREAM.md).
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
DOCS="$ROOT/apps/docs"
UPSTREAM_REF="${1:-FETCH_HEAD}"

if ! git rev-parse --verify "$UPSTREAM_REF" >/dev/null 2>&1; then
  echo "Missing ref: $UPSTREAM_REF" >&2
  echo "Run: git fetch https://github.com/hetari/shadcn-docs-template.git main" >&2
  exit 1
fi

# Upstream path prefix -> apps/docs path (empty = skip)
map_path() {
  case "$1" in
    app/*) echo "$DOCS/$1" ;;
    server/*) echo "$DOCS/$1" ;;
    modules/*) echo "$DOCS/$1" ;;
    ADOPTERS.md|GLOSSARY.md) echo "$DOCS/$1" ;;
    docs/adr/*) echo "$ROOT/$1" ;;
    .gitignore) echo "$DOCS/.gitignore" ;;
    *) return 1 ;;
  esac
}

SKIP_RE='__fixtures__|^(nuxt\.config\.ts|package\.json|bun\.lock|eslint\.config\.mjs|README\.md|app/lib/siteConfig\.ts)$'
# Never sync template content or marketing pages into Sulaf.
SKIP_RE="${SKIP_RE}|^content/"
SKIP_RE="${SKIP_RE}|^app/pages/index\.vue$|^app/pages/docs\.vue$"
# DocsCodeBlock keeps docs-local CodeBlockContent (ScrollArea); merge by hand after sync.
SKIP_RE="${SKIP_RE}|^app/components/content/DocsCodeBlock\.vue$"

SINCE="${SINCE_COMMIT:-}"
if [[ -z "$SINCE" ]]; then
  SINCE="$(grep -m1 'Last Synced Commit' "$DOCS/UPSTREAM.md" | sed -n 's/.*\[\`\([0-9a-f]*\).*/\1/p')"
fi
if [[ -z "$SINCE" ]]; then
  echo "Set SINCE_COMMIT or update Last Synced Commit in UPSTREAM.md" >&2
  exit 1
fi

echo "Syncing $SINCE..$UPSTREAM_REF (content/ and landing excluded)"

while IFS= read -r file; do
  if echo "$file" | grep -qE "$SKIP_RE"; then
    continue
  fi
  dest=$(map_path "$file") || continue
  if git cat-file -e "$UPSTREAM_REF:$file" 2>/dev/null; then
    mkdir -p "$(dirname "$dest")"
    git show "$UPSTREAM_REF:$file" >"$dest"
    echo "WROTE $dest"
  fi
done < <(git diff --name-only --diff-filter=ACMR "$SINCE".."$UPSTREAM_REF")

echo "Done. Merge nuxt.config.ts by hand, restore Sulaf app.vue if needed, run pnpm --filter @sulaf/docs build"