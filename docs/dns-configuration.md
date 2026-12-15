# DNS configuration and HTTPS

DNS translates names into records that clients can use to find a service. The hostname is what visitors type. DNS points it toward a host, while the hosting platform determines which site to serve for that hostname.

| Record or term | What it does |
| --- | --- |
| A record | Maps a hostname to an IPv4 address. An AAAA record serves the same role for IPv6. |
| CNAME record | Makes a subdomain an alias of another hostname. The target is a name such as `davidcanh1523-cloud.github.io`, with no protocol or URL path. |
| TXT record | Stores text. GitHub can use a TXT record it provides to verify control of a domain. |
| Apex domain | The registered domain without a prefix, such as `socialv-net.id.vn`. Use GitHub's documented apex records if hosting the apex on Pages. The three sites here use subdomains. |
| TTL | How long a DNS resolver can cache a record. Different clients may see old and new answers during a change. |
| HTTPS | HTTP over TLS. The certificate proves the server can serve the requested hostname, and TLS encrypts traffic in transit. |

## Observed configuration on December 9, 2026

| Pages repository | Custom hostname | CNAME target |
| --- | --- | --- |
| `smilecare-pro` | `smilecare.socialv-net.id.vn` | `davidcanh1523-cloud.github.io` |
| `menucard-gourmet` | `menu.socialv-net.id.vn` | `davidcanh1523-cloud.github.io` |
| `launchflow-pro` | `launchflow.socialv-net.id.vn` | `davidcanh1523-cloud.github.io` |

GitHub Pages showed the **GitHub Actions** publishing source and the expected custom domain in all three repositories. Each landing page returned HTTP 200 over HTTPS with its generated JavaScript and CSS also returning HTTP 200. The certificates were approved, and **Enforce HTTPS** was off in all three Pages settings at the time of the audit. Certificate availability and automatic HTTP-to-HTTPS redirects are separate checks.

## Set up a new Pages subdomain

1. Confirm control of the DNS zone. In the GitHub account or organization settings, request domain verification and add the exact TXT record GitHub provides.
2. In the repo's **Settings → Pages**, select **GitHub Actions** as the source and enter the full subdomain under **Custom domain**.
3. At the DNS provider, create a CNAME with the subdomain's label, such as `smilecare`, and the Pages owner hostname as its target. Check the full record name in the DNS UI before saving.
4. Verify DNS answers, let GitHub issue the certificate, then enable **Enforce HTTPS** if authorized. Check that an HTTP request redirects to HTTPS.
5. Deploy and check the expected page title over HTTPS. A shared CNAME target is normal. Pages uses the requested hostname to route traffic to the matching repository.

Custom workflow deployments keep the domain in Pages settings. A `CNAME` file in the uploaded artifact is unnecessary for this publishing mode. Use GitHub's documentation for apex configuration or if a domain moves to another repository. [Managing a GitHub Pages custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Verifying domain ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)

## Read-only verification

```bash
dig +short menu.socialv-net.id.vn CNAME
dig @1.1.1.1 +short menu.socialv-net.id.vn A
curl -fsS -o /dev/null -w '%{http_code} %{url_effective}\n' https://menu.socialv-net.id.vn/
curl -sS -o /dev/null -D - http://menu.socialv-net.id.vn/
```

The CNAME should match the Pages owner hostname. The HTTPS probe should return 200 for the correct page. The HTTP probe should return a redirect with an HTTPS `Location` header after enforcement is enabled. [Securing GitHub Pages with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
