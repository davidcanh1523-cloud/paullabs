# DevOps Intern interview guide

Use the local build results and existing deployments to explain what you verified. The revised workflows were prepared and checked locally. Their first GitHub run requires an approved push.

## Git and reproducible builds

1. **What is Git, and how is it different from GitHub?**

   Git is the tool that records file history. GitHub hosts Git repositories and provides collaboration tools such as pull requests and Actions.

2. **What does a commit contain?**

   A commit records a snapshot of the staged changes, with a message, author metadata, and a reference to its parent commit. Its SHA identifies it.

3. **Why create a branch?**

   A branch gives a change its own history so it can be developed and reviewed while the main branch stays available.

4. **What is a pull request?**

   It is a proposal to merge changes from one branch into another. It provides a place to review the diff and examine CI results.

5. **Why commit a package lockfile?**

   It records resolved dependency versions and integrity information. A clean install can reproduce the dependency graph across workstations and CI.

6. **How does `npm ci` differ from `npm install`?**

   `npm ci` requires a lockfile, installs its dependency graph into a clean `node_modules`, and fails if the lockfile and manifest disagree. `npm install` can update the lockfile.

7. **What does `.gitignore` do?**

   It tells Git which untracked files to ignore. Files already tracked remain tracked. Typical examples are local secrets, runtime data, and generated build output.

## CI and web deployment

8. **What is CI?**

   Continuous integration runs checks on changes as they arrive. Paul Labs uses a workflow to install locked dependencies and verify the Next.js build.

9. **What is a deployment artifact?**

   It is the packaged output of a build. The Vite workflows hand GitHub Pages a packaged copy of `dist/`.

10. **What can GitHub Pages host?**

    It hosts static files such as HTML, CSS, and JavaScript. A web app that needs server-side API handlers must run that logic on a server or another compatible runtime.

11. **Why does the Vite base path matter?**

    Vite includes the base in generated asset URLs. A custom domain at its root uses `/`, while a project served at `/<repo>/` typically uses that directory as its base.

12. **Why might a page return HTTP 200 but look blank?**

    The initial HTML can load while its JavaScript is missing or crashes. Check the first error in DevTools and inspect its status code and content type.

13. **What would you check if `configure-pages` returned 404?**

    Check whether Pages is enabled, whether the source is GitHub Actions, and whether the workflow can read the Pages site. The historical Paul Labs landing-page runs show this error and later successful reruns on the same commits.

## DNS, networking, and HTTPS

14. **What is DNS?**

    DNS is a distributed system for looking up records associated with domain names. It helps clients find the host serving a name.

15. **How do A and CNAME records differ?**

    An A record points a name to an IPv4 address. A CNAME makes one name an alias of another name.

16. **Why can two DNS resolvers give different answers after a change?**

    They may have cached the old answer at different times. The record's TTL determines how long a resolver can normally reuse that cached answer.

17. **How does GitHub verify domain ownership?**

    GitHub asks for a specific DNS TXT record. Publishing it in the domain's DNS zone shows that the account can make changes to that domain.

18. **What is the difference between HTTP and HTTPS?**

    HTTPS uses TLS to authenticate the hostname and encrypt traffic. HTTP does neither. A certificate makes HTTPS available, while an HTTP redirect is configured separately.

19. **How would you tell a DNS problem from a web server problem?**

    First use `dig` to check name resolution. Then use `curl` to check TLS and the HTTP status. A DNS timeout happens before an HTTP status can be returned.

20. **How would you roll back a bad Pages deployment?**

    Find the failing version in the workflow run history. Revert the faulty commit with Git and redeploy the resulting known-good version. Check the live page and its generated assets again.

## Portfolio entry for a CV

**Paul Labs | Personal Project — Web Deployment and CI/CD**

- Audited four Git repositories for build scripts, environment variables, static assets, and deployment configuration.
- Standardized GitHub Actions workflows for three GitHub Pages sites using Node.js, npm lockfiles, and pnpm frozen installs.
- Verified four clean production builds and checked custom-domain DNS, TLS, and asset delivery for three live sites.
- Documented deployment architecture, DNS configuration, and troubleshooting runbooks using Markdown and Mermaid.

## Suggested GitHub descriptions

| Repository | Description |
| --- | --- |
| `paullabs` | Next.js web deployment portfolio with GitHub Actions build validation and DNS and troubleshooting guides. |
| `smilecare-pro` | React and Vite dental clinic demo on GitHub Pages with an interactive treatment survey and quote flow. |
| `menucard-gourmet` | React and Vite restaurant demo with a digital menu, table booking, and GitHub Pages deployment. |
| `launchflow-pro` | React and Vite SaaS landing-page demo with pricing previews and a lockfile-based GitHub Pages workflow. |
