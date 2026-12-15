# Deployment architecture

Paul Labs has two build targets. The landing pages are static sites on GitHub Pages. The main Next.js app also has API routes that need a Node.js runtime.

## Static landing pages

```mermaid
flowchart TD
    Trigger["Push to main or manual workflow run"] --> Checkout["Check out the selected commit"]
    Checkout --> Install["Set up Node.js 26 and install from lockfile"]
    Install --> Build["Run TypeScript and Vite build"]
    Build --> PagesConfig["Read GitHub Pages settings"]
    PagesConfig --> Upload["Upload dist/ as a Pages artifact"]
    Upload --> Deploy["Deploy to github-pages environment"]
    Deploy --> Verify["Check HTTPS homepage and generated JS and CSS"]
```

| Repository | Dependency install | Build | Published directory |
| --- | --- | --- | --- |
| SmileCare Pro | `npm ci` | `npm run build` | `dist/` |
| MenuCard Gourmet | `npm ci` | `npm run build` | `dist/` |
| LaunchFlow Pro | `pnpm install --frozen-lockfile` | `pnpm run build` | `dist/` |

Each repository commits its lockfile so the same dependency graph is used for local builds and GitHub Actions. The workflow declares `contents: read`, `pages: write`, and `id-token: write`. The last two permissions let GitHub authorize the deployment. The UI uses a single HTML entry point with in-page sections, so Pages can serve the app without configuring a server rewrite for deep links. [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

All three sites use `base: '/'` because their public URLs start at the root of a custom hostname. If the deployment changed to a URL under `/<repository>/`, Vite's base would need to match that path. The build rewrites imported JS and CSS asset references to include the base. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html)

## Main Paul Labs app

```mermaid
flowchart LR
    Commit["Commit or pull request"] --> CI["GitHub Actions build check"]
    CI --> Build["npm ci and npm run build"]
    Build --> Local["Local Node.js smoke check"]
    Build -. "Future hosting after application review" .-> Host["Node.js-compatible host"]
    Host --> API["Admin auth and lead APIs"]
    API --> Integrations["Optional Firebase and SMTP"]
```

`next build` prerenders public pages where possible and keeps `/api/admin/auth` and `/api/leads` as dynamic route handlers. GitHub Pages cannot execute those handlers. A future full-app deployment needs a Node.js-compatible host and storage that survives restarts, plus a review of admin authentication, lead API authorization, and external services. The CI workflow builds without real credentials. [Next.js static export limitations](https://nextjs.org/docs/app/guides/static-exports)

## Owner checklist for future releases

1. Inspect the diff and verify the relevant lockfile. Keep secrets, runtime records, `node_modules/`, and built output local.
2. Run the production build and preview. Check the HTML and its generated assets.
3. After an approved push, confirm the **Actions** run used the intended commit and deployed the Pages artifact. Check the public URL over HTTPS.
4. If a release breaks, review the build and deployment logs first. A revert of the offending commit followed by a successful redeploy produces an auditable rollback. Keep unrelated DNS settings intact.

See [DNS configuration](dns-configuration.md) and [troubleshooting](troubleshooting.md).
