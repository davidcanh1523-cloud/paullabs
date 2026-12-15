# Deployment troubleshooting

Start with the failing URL or workflow step. Record the commit SHA, request path, status code, and environment before changing configuration.

## Issues fixed in this workspace

| Finding | Evidence | Change or disposition |
| --- | --- | --- |
| SmileCare and MenuCard lacked per-repo npm lockfiles | The workflows used `npm install` and neither standalone repo tracked a lockfile. | Generated each repo's lockfile and changed the workflows to `npm ci`. Clean installs and production builds passed. |
| LaunchFlow CI bypassed its pnpm lockfile | The repo tracked `pnpm-lock.yaml`, while the workflow ran `npm install`. | Pinned the pnpm version and used `pnpm install --frozen-lockfile` and `pnpm run build`. A clean install and build passed. |
| LaunchFlow's social metadata used a different hostname | `og:url` pointed outside the verified Pages custom domain. | Updated it to `https://launchflow.socialv-net.id.vn/` and checked the generated HTML. |
| The hub lacked build CI and a safe, committable env template | The starter README offered generic hosting instructions and ignored the old env example. The worktree also held generated lead and notification JSON. | Added a build-only workflow and a blank env template, ignored runtime records while preserving the files locally, and removed built-in fallback admin credentials. The clean build passed without private config. |

## Observed in production or deployment history

- **Pages 404 on initial deploy.** All three failed runs show `Get Pages site failed` at `configure-pages`. Later manual runs succeeded on the same commits. Pages now uses the Actions source in all three repositories. The historical runs predate the audit.
- **Transient MenuCard DNS timeout.** The first HTTP probe timed out resolving the hostname. A fresh local query and a second resolver returned the expected CNAME and addresses. The HTTPS page and both generated assets then returned 200.

Historical runs · [SmileCare failure](https://github.com/davidcanh1523-cloud/smilecare-pro/actions/runs/44035664231) → [success](https://github.com/davidcanh1523-cloud/smilecare-pro/actions/runs/44039564351) · [MenuCard failure](https://github.com/davidcanh1523-cloud/menucard-gourmet/actions/runs/44035471194) → [success](https://github.com/davidcanh1523-cloud/menucard-gourmet/actions/runs/44039652154) · [LaunchFlow failure](https://github.com/davidcanh1523-cloud/launchflow-pro/actions/runs/44035199113) → [success](https://github.com/davidcanh1523-cloud/launchflow-pro/actions/runs/44039855070)

## Local verification results

| Repository | Clean install and production build | Output |
| --- | --- | --- |
| Paul Labs | Passed with `npm ci` and `npm run build` | `.next/` |
| SmileCare Pro | Passed with `npm ci` and `npm run build` | `dist/` |
| MenuCard Gourmet | Passed with `npm ci` and `npm run build` | `dist/` |
| LaunchFlow Pro | Passed with `pnpm install --frozen-lockfile` and `pnpm run build` | `dist/` |

Validated from separate source copies on macOS with Node.js 26.8.1, npm 11.19.0, and pnpm 12.3.4. The hub served `/`, `/demos`, and `/quote` successfully in production mode. Each landing page's local preview served its HTML, JavaScript, and CSS with the expected content types. All four workflow files passed `actionlint`. The revised workflows have yet to run on GitHub. The existing production sites were checked separately.

## Troubleshooting examples

These scenarios describe what to try if the symptom appears in a future release.

| Symptom | First checks | Possible fix |
| --- | --- | --- |
| Blank page after deployment | Open DevTools **Console** and **Network**. Check whether the HTML returned 200 while its JS returned 404, returned HTML, or threw a runtime error. | Reproduce with the production preview. Correct the first missing asset or runtime error and rebuild. |
| Incorrect Vite base | Compare the public URL path with `base` in `vite.config.ts` and inspect the asset URLs in `dist/index.html`. | Use `/` on a custom-domain root or `/<repository>/` for a GitHub project URL served at that path. |
| Broken static assets | Check the filename case, relative paths, and whether the file appears in `dist/`. Compare the response's content type with the expected type. | Import assets through Vite, or place public files in `public/` and use base-aware paths where needed. Re-upload the rebuilt artifact. |
| Wrong DNS record | Use `dig` to check the CNAME and compare two resolvers. Check the public hostname and the repo's saved domain value. | Correct the exact conflicting record after approval. Wait for cached answers to expire and repeat both checks. |
| Domain or certificate verification fails | Check the exact TXT record requested by GitHub, the Pages custom domain, the DNS destination, and the certificate state. | Save the required record or settings after approval, allow time for verification, and enable HTTPS enforcement once available. |
| GitHub Actions build fails | Inspect the first failed step. Check Node and package manager versions, the lockfile, TypeScript output, and network access for dependency and font downloads. | Reproduce the same install/build commands from a clean checkout. Update dependencies and their lockfile together when needed. |
| Pages deployment fails after the build | Check the Pages source, workflow permissions, artifact contents, and `github-pages` deployment environment. | Enable Actions-based Pages if missing, or correct the permissions or artifact path in the workflow. |
| Main Paul Labs build fails fetching fonts | Check whether the build runner can reach Google Fonts and resolve its hostnames. | Retry from the intended build environment with network access. A build succeeds only after `next/font` finishes downloading the font files. |

See [Vite static deployment](https://vite.dev/guide/static-deploy.html) and [GitHub Pages troubleshooting](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages).
