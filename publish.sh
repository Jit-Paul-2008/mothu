#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
gh auth status --hostname github.com || gh auth login --hostname github.com --git-protocol https --web
owner=$(gh api user --jq .login)
repo="$owner/mothu"
echo "Publishing to public repository $repo"
if ! gh repo view "$repo" >/dev/null 2>&1; then
  gh repo create "$repo" --public
fi
test "$(gh repo view "$repo" --json visibility --jq .visibility)" = PUBLIC || exit 1
remote="https://github.com/$repo.git"
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push "$remote" main:main
if ! gh api "repos/$repo/pages" >/dev/null 2>&1; then
  gh api --method POST "repos/$repo/pages" -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
fi
gh api "repos/$repo/pages" --jq '.html_url'
