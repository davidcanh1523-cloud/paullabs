# Paul Labs

Paul Labs is a personal web application portfolio for Nguyễn Đức Cảnh. It brings together a Next.js showcase and three independently hosted React demos. This repository documents how the projects are built, hosted, and checked.

## Project collection

| Project | What it demonstrates | Repository | Live demo |
| --- | --- | --- | --- |
| Paul Labs | Project catalog, screenshot galleries, service pages, quotes, and a local lead-management workflow | [paullabs](https://github.com/davidcanh1523-cloud/paullabs) · remote exists and was empty at audit time | Run locally at `/demos` |
| SmileCare Pro | Dental landing page, treatment gallery, interactive survey, and quote modal | [smilecare-pro](https://github.com/davidcanh1523-cloud/smilecare-pro) | [SmileCare Pro](https://smilecare.socialv-net.id.vn/) |
| MenuCard Gourmet | Restaurant menu, VIP booking demo, and simulated table QR and manager flows | [menucard-gourmet](https://github.com/davidcanh1523-cloud/menucard-gourmet) | [MenuCard Gourmet](https://menu.socialv-net.id.vn/) |
| LaunchFlow Pro | SaaS and course landing page, pricing comparison, responsive previews, and a Zalo inquiry flow | [launchflow-pro](https://github.com/davidcanh1523-cloud/launchflow-pro) | [LaunchFlow Pro](https://launchflow.socialv-net.id.vn/) |

The three landing-page URLs were verified over HTTPS on December 9, 2026. The Paul Labs hub was validated locally. The source repository is [davidcanh1523-cloud/paullabs](https://github.com/davidcanh1523-cloud/paullabs).

## Stack and source layout

- **Hub** · Next.js App Router, React, TypeScript, Tailwind CSS, and npm. Firebase and Nodemailer are optional integrations for the lead workflow.
- **Landing pages** · React, TypeScript, Vite, Tailwind CSS, and npm or pnpm.
- **Delivery** · Git, GitHub Actions, GitHub Pages, DNS CNAME records, and HTTPS.
- **Hub source** · `src/app/` contains routes and API handlers, `src/components/` contains reused UI, `src/data/` contains the demo catalog, and `public/` contains assets.

## Run Paul Labs locally

Use Node.js 26 and npm from this repository's root.

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the local demo catalog](http://127.0.0.1:3000/demos). The catalog runs with no private configuration.

For optional local admin, Firebase, or email features, create `.env.local` from [the blank template](.env.example) and fill only the values you need. Keep `.env.local` and runtime records under `data/` private. Variables prefixed with `NEXT_PUBLIC_` can be included in the browser bundle.

## Production build

```bash
npm run build
npm start -- --hostname 127.0.0.1
```

Next.js writes its output to `.next/`. The full build runs on Node.js and may download Google Fonts at build time through `next/font`. Complete the authentication, API authorization, and persistent storage review before exposing the hub to the internet.

## Deployment architecture

```mermaid
flowchart LR
    Hub["Paul Labs repository"] --> HubCI["GitHub Actions build check"]
    HubCI --> HubBuild["Next.js build (.next/)"]
    HubBuild -. "Full app requires a Node.js host" .-> Runtime["Node.js runtime"]

    Sites["Three Vite repositories"] --> Build["GitHub Actions: locked install and build"]
    Build --> Artifact["Static dist/ artifact"]
    Artifact --> Pages["GitHub Pages"]
    Domain["Custom subdomains (DNS CNAME)"] --> Pages
    Browser["Browser"] -->|HTTPS| Domain
```

GitHub Pages hosts the three static builds. Each landing repository builds on `main` and supports a manual deployment run. **Settings → Pages** uses the **GitHub Actions** source, with the matching custom subdomain and a Vite base of `/`.

The hub workflow in [`build.yml`](.github/workflows/build.yml) runs `npm ci` and `npm run build` on pull requests to `main`, pushes to `main`, and manual runs. The full hub relies on live API route handlers for quote submissions, admin sign-in, and lead management. GitHub Pages serves static files and cannot run those handlers. The hub workflow checks the build. It has no deployment step or verified public custom domain. [Next.js static export limitations](https://nextjs.org/docs/app/guides/static-exports)

For a future hub deployment, use the DNS records provided by its Node.js hosting provider. Once the hostname serves a valid TLS certificate, set the metadata base in [`src/app/layout.tsx`](src/app/layout.tsx) and the server-side `ADMIN_URL` to the verified HTTPS origin.

## Technical skills demonstrated

- Reproducible dependency installs with npm and pnpm lockfiles.
- CI build validation and deployment artifact configuration across separate Git repositories.
- DNS and HTTPS verification with `dig`, HTTP requests, and GitHub Pages settings.
- Static asset and base-path checks, build-log diagnosis, and deployment documentation.

## Technical documentation

- [Deployment architecture](docs/deployment-architecture.md)
- [DNS configuration and HTTPS](docs/dns-configuration.md)
- [Troubleshooting and audit findings](docs/troubleshooting.md)
- [DevOps Intern interview guide](docs/interview-guide.md)
