# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x     | :white_check_mark: |
| < 1.0   | :x:                |

The latest version at https://toolfrnd.com and in the `main` branch always receives
security updates. Older release tags are archived.

## Reporting a Vulnerability

If you discover a security vulnerability in Toolfrnd, please **do not** open a
public GitHub issue. Report it privately so we can fix it before it is widely known.

**Preferred contact:**

- Email: `toolfrnd.official@gmail.com`
- Subject line: `[SECURITY] <short description>`

Please include:

1. The URL and tool affected (e.g., `/tools/jpg-to-pdf`)
2. Steps to reproduce
3. Impact assessment (what can an attacker do?)
4. Your proposed fix (optional)
5. Your name/handle for credit (optional)

## Response Timeline

- **Initial acknowledgment:** within 48 hours
- **Severity assessment:** within 5 business days
- **Patch release:** depends on severity
  - Critical: within 7 days
  - High: within 14 days
  - Medium: within 30 days
  - Low: next regular release

## Scope

### In scope:
- All pages on toolfrnd.com
- All JavaScript running in browser
- XSS, prototype pollution, DOM clobbering
- Any way to leak user input to external servers
- Clickjacking on tool pages
- Dependency vulnerabilities (jsPDF, pdf.js, etc.)
- Open redirects
- Supply chain attacks via CDN

### Out of scope:
- Social engineering attacks
- Physical attacks
- Denial of service (DoS)
- Spam or abuse of tools
- Issues requiring attacker to have physical access to victim's device
- Rate limiting (no rate limits on client-side tools)
- Missing security headers that don't lead to a practical attack
- Theoretical vulnerabilities without proof of concept

## Safe Harbor

We support responsible security research. If you make a good-faith effort to
comply with this policy during your security research, we will:

- Consider your research to be authorized conduct
- Not pursue legal action against you
- Work with you to understand and resolve the issue quickly
- Credit you publicly (if desired) once the issue is resolved

## Security Standards

Toolfrnd follows these security practices:

- All tool processing happens **client-side** - no user input is sent to any server
- Google Analytics consent-gated via **Consent Mode v2** (GDPR compliant)
- External libraries loaded via CDN with planned SRI integrity hashes
- HTTPS only (HSTS enforced by Cloudflare Pages)
- Content Security Policy headers (future enhancement)
- Regular dependency audits

## security.txt

We also publish a machine-readable security contact at:
https://toolfrnd.com/.well-known/security.txt

## Thank You

Responsible disclosure helps keep Toolfrnd users safe. Thank you for taking the
time to report issues responsibly.

- Asad Ilyas
  Founder, Toolfrnd
