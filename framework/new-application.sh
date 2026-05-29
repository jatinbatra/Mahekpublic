#!/usr/bin/env bash
# Scaffold a new pitch-site application folder.
#
# Usage:
#   bash framework/new-application.sh "Company Name" "Role Title"
#
# Creates applications/<company-role>/ with:
#   - INTAKE.md   (blank intake to fill in)
#   - PROMPT.md   (the master prompt, for reference)
#   - START_HERE.md (next steps)
#
# Then: fill in INTAKE.md, cd into the folder, and hand PROMPT.md + INTAKE.md
# to your coding agent to generate the site.

set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: bash framework/new-application.sh \"Company Name\" \"Role Title\""
  exit 1
fi

COMPANY="$1"
ROLE="$2"

# Resolve repo root from this script's location, so it works from any cwd.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

slugify() {
  echo "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g'
}

SLUG="$(slugify "$COMPANY")-$(slugify "$ROLE")"
DEST="$ROOT/applications/$SLUG"

if [ -d "$DEST" ]; then
  echo "Folder already exists: applications/$SLUG"
  echo "Delete it first if you want to start over."
  exit 1
fi

mkdir -p "$DEST"
cp "$SCRIPT_DIR/INTAKE.template.md" "$DEST/INTAKE.md"
cp "$SCRIPT_DIR/PROMPT.md" "$DEST/PROMPT.md"

cat > "$DEST/START_HERE.md" <<EOF
# $ROLE at $COMPANY

## Next steps
1. Fill in INTAKE.md with everything about you, the role, and the hiring manager.
   Paste full text, not summaries. The output quality is capped by what you put here.
2. From inside this folder, hand PROMPT.md followed by your completed INTAKE.md to
   your coding agent. It will generate index.html, styles.css, script.js, and the
   deploy configs right here.
3. Deploy this folder to Vercel or Netlify (see the generated README.md).
4. Put the live URL in your application and your note to the hiring manager.

Reference example: the repo root is a finished, deployed site you can model from.
Framework details: ../../framework/PLAYBOOK.md
EOF

echo "Created applications/$SLUG/"
echo "  - INTAKE.md      (fill this in)"
echo "  - PROMPT.md      (the generation prompt)"
echo "  - START_HERE.md  (next steps)"
echo ""
echo "Next: open applications/$SLUG/INTAKE.md and fill it in."
