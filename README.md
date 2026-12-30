# Deploy Atmaram’s DevOps portfolio to atmaram.live

## First deployment on macOS

This package proposes a **new public repository** named viraj0510/atmaram-devops-portfolio and a public GitHub Pages site. Both the code and the sample résumé become public if you type PUBLISH. The existing viraj0510/portfolio repository and private ChatGPT Site stay unchanged. If you want private source, do not run the script.

1. Extract the entire ZIP in Downloads. Review public/resume.pdf and replace it if needed. Remove any personal details you do not want public. Review the site copy in app/page.tsx and app/data.ts.
2. In Terminal, run the following from the extracted folder. Install GitHub CLI first if missing. Homebrew users can run `brew install gh`. Without Homebrew, use https://cli.github.com/.
   ```bash
   cd ~/Downloads/atmaram-portfolio
   bash deploy.sh
   ```
3. Sign in to GitHub as **viraj0510** if prompted. The script checks the account, creates the repository, configures the custom domain, and pushes the workflow. GitHub may require workflow permission. If an existing session lacks it, run `gh auth refresh -h github.com -s workflow` and rerun the script from the same folder.
4. Check https://github.com/viraj0510/atmaram-devops-portfolio/actions for a green deployment. In Settings → Pages, confirm that the source is GitHub Actions and the custom domain is atmaram.live. If GitHub requests domain verification, use https://github.com/settings/pages and add the exact TXT value shown there. Verify ownership before pointing DNS to GitHub. Do not switch DNS until GitHub has accepted the domain.

## GoDaddy DNS

Open https://dcc.godaddy.com/ and choose atmaram.live → DNS. Save a copy of existing records for rollback. The initial lookup found GoDaddy nameservers, two parking A records (15.197.148.33 and 3.33.130.190), and www pointing to atmaram.live. Recheck live values before editing. If another service now uses the domain, stop and review before replacing anything.

Replace only the parked A records for @ with the four rows below. If parking or forwarding locks them, review the domain's forwarding setting first. Change the existing www CNAME to the value below to serve www as well. Keep unrelated records, including mail, TXT, nameservers and other subdomains. Use the default TTL.

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | viraj0510.github.io |

Once the DNS check passes and GitHub issues the certificate, enable **Enforce HTTPS** in Settings → Pages. Check the following, allowing up to 24 hours for DNS changes.
```bash
dig +short atmaram.live A
dig +short www.atmaram.live CNAME
curl -fsSL https://atmaram.live/health.json
curl -fsSI https://atmaram.live/resume.pdf
```
Expect all four A records, the GitHub CNAME, a JSON status of ok and a PDF response. Open the site and test the contact links and résumé from a private window. For rollback, restore your saved DNS records before releasing the custom domain from GitHub Pages. For an application-only rollback, revert the problem commit and push main.

## Updates

Run `npm ci` on Node.js 24, then `npm run dev` to work locally. Run `npm run lint && npm run build && node scripts/check.mjs` to reproduce the CI checks. After launch, commit changes and push main. Pull requests run checks without deploying. The Actions workflow builds the Next.js static export, checks required assets and deploys out/ to Pages. No external cloud token is required. Docker is optional for local testing with `docker compose up --build`.

## Contact delivery

GitHub Pages has no server-side form handler. This build keeps LinkedIn messaging available until email delivery is activated. To enable email without publishing the recipient address, open https://atmaram.live/setup-email.html after DNS and HTTPS work. Enter your inbox in your own browser, submit, and activate the form through the provider's email. The provider processes the submitted details. In the repository under Settings → Secrets and variables → Actions → Variables, set **NEXT_PUBLIC_FORMSUBMIT_ID** to FormSubmit's public anonymous ID, without a URL prefix. This is a public value. Never enter an email address, activation URL, password or secret token. Use Actions → Deploy portfolio → Run workflow on main to rebuild. Test inbox delivery before relying on the form. The previous server-side delivery test was rejected, so delivery remains unverified.

## Content and sources

Six DevOps case studies distinguish personal work, a community app, and a forked GitOps lab. The terminal is a simulation. app/snapshot.json is a December 30, 2026 fallback when public GitHub requests fail. Logos are from Devicon with the included license. Technology trademarks belong to their owners.

- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://formsubmit.co/documentation
