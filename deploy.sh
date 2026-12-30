#!/usr/bin/env bash
# Launch from the extracted folder on macOS or Linux with bash deploy.sh
set -euo pipefail
cd "$(dirname "$0")"
account=viraj0510
repo="$account/atmaram-devops-portfolio"
domain=atmaram.live
url="https://github.com/$repo"
fail(){ printf '%s\n' "$*" >&2; exit 1; }
command -v git >/dev/null || fail "Install Git, then run this script again."
command -v gh >/dev/null || fail "Install GitHub CLI with brew install gh, then rerun bash deploy.sh."
if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  gh auth login --web --hostname github.com --git-protocol https --scopes workflow
fi
[ "$(gh api user --jq .login)" = "$account" ] || fail "Sign in to the viraj0510 account with gh auth switch -u viraj0510 before continuing."
[ -f .github/workflows/portfolio.yml ] && [ -s public/resume.pdf ] || fail "Extract the complete ZIP, including hidden files."
if [ ! -e .git ]; then
  if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then fail "Extract this folder outside your other Git repositories."; fi
  git init -b main
  git config user.name "Atmaram Korgaonkar"
  git config user.email "$(gh api user --jq .id)+viraj0510@users.noreply.github.com"
  git config --local credential.https://github.com.helper '!gh auth git-credential'
  git config --local portfolio.setup "atmaram.live"
fi
[ "$(git config --local --get portfolio.setup || true)" = "$domain" ] || fail "This directory already contains a different checkout. Use the extracted ZIP."
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "This will create a NEW PUBLIC repository at $url and publish its source and résumé."
  echo "The included PDF is a sample unless you replaced public/resume.pdf."
  read -r -p "Type PUBLISH to proceed: " confirm
  [ "$confirm" = PUBLISH ] || fail "Cancelled. No repository created."
  gh repo create "$repo" --public --description "Atmaram Korgaonkar | DevOps portfolio" --homepage "https://$domain"
  git remote add origin "$url.git"
fi
[ "$(git remote get-url origin)" = "$url.git" ] || fail "Unexpected repository remote. Stopped."
[ "$(git branch --show-current)" = main ] || fail "Switch to main to deploy."
if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git add README.md .gitignore
  git commit -m "Initialize portfolio"
fi
git push -u origin main
pages="repos/$repo/pages"
if ! gh api "$pages" --silent 2>/dev/null; then
  gh api --method POST "$pages" -f build_type=workflow --silent
fi
current="$(gh api "$pages" --jq '.cname // ""')"
[ -z "$current" ] || [ "$current" = "$domain" ] || fail "A different domain is configured. Stopped."
gh api --method PUT "$pages" -f build_type=workflow -f cname="$domain" --silent
[ "$(gh api "$pages" --jq .cname)" = "$domain" ] || fail "Check the domain in GitHub Pages before changing DNS."
git add -- .github/workflows/portfolio.yml .dockerignore .env.example .gitignore Dockerfile README.md app compose.yaml dev.mjs eslint.config.mjs next.config.mjs package-lock.json package.json postcss.config.mjs public scripts tsconfig.json deploy.sh
if ! git diff --cached --quiet; then
  git commit -m "Deploy Next.js DevOps portfolio with GitHub Actions"
  git push origin main
else
  gh workflow run portfolio.yml --repo "$repo" --ref main
fi
echo "Open $url/actions to check deployment."
echo "After the workflow succeeds, check $url/settings/pages for atmaram.live."
echo "Follow the DNS steps in README.md. No DNS records have been edited by this script."
