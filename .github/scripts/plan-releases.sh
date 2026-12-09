#!/usr/bin/env bash
# Plans releases against the pool and outputs how many there are.

set -euo pipefail
# shellcheck source=.github/scripts/lib.sh
. "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

dirs=(--plugins-dir themes)
if [ -d plugins ]; then
	dirs=(--plugins-dir plugins "${dirs[@]}")
fi

bun x valenced-plugin plan-releases "${dirs[@]}" --pool "$POOL_CHECKOUT/pool" --out "$PLAN"

echo "count=$(jq 'length' "$PLAN")" >> "$GITHUB_OUTPUT"
