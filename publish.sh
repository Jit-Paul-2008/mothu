#!/usr/bin/env bash
set -euo pipefail
trap 'echo "Publishing stopped at line $LINENO. See the error above." >&2' ERR
export GH_HOST=github.com
cd "$(dirname "$0")"
if command -v node >/dev/null; then
  node tests/logic.cjs
  if node -e "require.resolve('playwright')" 2>/dev/null; then
    echo "Running browser checks. 3D rendering can take several minutes. See .previews/browser.log for progress."
    if node tests/browser.cjs; then
      echo "Browser checks passed. Screenshots are in .previews"
    else
      result=$?
      if [[ $result != 77 ]]; then
        echo "Browser checks failed. Nothing was pushed. See the error above and .previews/browser.log." >&2
        exit "$result"
      fi
      echo "No browser available. Only offline checks ran."
    fi
  fi
fi
if ! owner=$(gh api user --jq .login); then
  echo "Check internet access and gh auth status before publishing." >&2
  exit 1
fi
repo="$owner/mothu"
echo "Publishing to public repository $repo"
gh repo view "$repo" --json nameWithOwner --jq .nameWithOwner
test "$(gh repo view "$repo" --json visibility --jq .visibility)" = PUBLIC || { echo "Repository is not public. No visibility change made."; exit 1; }
remote="https://github.com/$repo.git"
if [[ "$(git branch --show-current)" != main ]] || ! git diff --quiet HEAD --; then
  echo "Publication needs the reviewed version committed on main." >&2
  exit 1
fi
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push "$remote" main:main
pages="repos/$repo/pages"
source_args=(-f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/')
if config=$(gh api "$pages" --jq '[.build_type,.source.branch,.source.path]|join(":")' 2>&1); then
  echo "Current Pages configuration: $config"
  if [[ "$config" != 'legacy:main:/' ]]; then
    echo "Setting Pages source to main /"
    gh api -X PUT "$pages" "${source_args[@]}" >/dev/null
  fi
elif [[ "$config" == *404* ]]; then
  echo "Enabling GitHub Pages"
  gh api -X POST "$pages" "${source_args[@]}" >/dev/null
else
  echo "$config" >&2
  exit 1
fi
url=$(gh api "$pages" --jq .html_url)
echo "Checking $url"
gh api -X POST "$pages/builds" >/dev/null || echo "Build request failed. Checking for an existing deployment."
revision=$(git rev-parse HEAD)
verify_site() {
  local file expected served
  for file in index.html site.js objects.js style.css content.js cover.jpg stills/0-1680.webp stills/0-780.webp fonts/dm-serif-display-latin-400-{normal,italic}.woff2; do
    expected=$(git show "HEAD:$file" | sha256sum)
    served=$(curl -fsSL --max-time 12 "${url%/}/$file?v=$revision" 2>/dev/null | sha256sum) || return 1
    [[ "$expected" == "$served" ]] || return 1
  done
}
for attempt in {1..30}; do
  if verify_site; then
    echo "Verified Mothu. homepage at $url"
    exit 0
  fi
  echo "Waiting for Pages ($attempt/30)"
  sleep 6
done
echo "Homepage still unavailable. Review https://github.com/$repo/actions"
gh api "$pages/builds/latest" --jq '{status, error: .error.message, commit}' || true
exit 1
