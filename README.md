# Toolfrnd - 35+ Free Browser-Based Online Tools

> No signup. No tracking. No uploads. Everything runs in your browser.

🌐 **Live site:** [https://toolfrnd.com](https://toolfrnd.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Ftoolfrnd.com)](https://toolfrnd.com)
[![Tools](https://img.shields.io/badge/tools-35%2B-brightgreen)](https://toolfrnd.com)

## Why Toolfrnd

Every "free" online tool site today wants your email, uploads your files to unknown servers, or plasters the screen with ads. I got tired of it, so I built Toolfrnd:

- **No signup, no email wall** - open any tool, use it, close the tab
- **No uploads** - all processing happens in your browser (Canvas API, Web Crypto, FileReader)
- **No tracking of inputs** - only standard Google Analytics page views
- **Free forever** - no premium tier, no watermarks, no limits
- **Open source** - audit the code yourself

## Tools Included (35+)

### Calculators
- [Age Calculator](https://toolfrnd.com/tools/age-calculator) - Exact age in years, months, days, hours
- [BMI Calculator](https://toolfrnd.com/tools/bmi-calculator) - WHO BMI bands
- [Calorie Calculator](https://toolfrnd.com/tools/calorie-calculator) - Mifflin-St Jeor BMR + TDEE
- [Water Intake Calculator](https://toolfrnd.com/tools/water-intake) - Daily hydration needs
- [Loan EMI Calculator](https://toolfrnd.com/tools/loan-calculator) - Monthly payments + amortization
- [SIP Calculator](https://toolfrnd.com/tools/sip-calculator) - Mutual fund SIP maturity
- [Compound Interest Calculator](https://toolfrnd.com/tools/compound-interest)
- [Percentage Calculator](https://toolfrnd.com/tools/percentage-calculator)
- [Discount Calculator](https://toolfrnd.com/tools/discount-calculator)
- [Date Difference Calculator](https://toolfrnd.com/tools/date-difference)
- [Tip Calculator](https://toolfrnd.com/tools/tip-calculator) - US, UK, EU standards

### Developer Tools
- [Base64 Encoder/Decoder](https://toolfrnd.com/tools/base64-encoder)
- [JWT Decoder](https://toolfrnd.com/tools/jwt-decoder)
- [UUID Generator](https://toolfrnd.com/tools/uuid-generator) - v1 and v4
- [Hash Generator](https://toolfrnd.com/tools/hash-generator) - MD5, SHA-1, SHA-256, SHA-512
- [Timestamp Converter](https://toolfrnd.com/tools/timestamp-converter) - Unix epoch
- [Regex Tester](https://toolfrnd.com/tools/regex-tester) - Live JavaScript regex
- [JSON Formatter](https://toolfrnd.com/tools/json-formatter)
- [CSS Gradient Generator](https://toolfrnd.com/tools/css-gradient) - Linear, radial, conic

### Unit Converters
- [cm to inches Converter](https://toolfrnd.com/tools/cm-to-inches)
- [kg to lbs Converter](https://toolfrnd.com/tools/kg-to-lbs)
- [Celsius to Fahrenheit](https://toolfrnd.com/tools/celsius-to-fahrenheit)
- [Feet to Meters Converter](https://toolfrnd.com/tools/feet-to-meters)
- [Universal Unit Converter](https://toolfrnd.com/tools/unit-converter)

### Image, PDF & Text
- [JPG to PDF Converter](https://toolfrnd.com/tools/jpg-to-pdf)
- [PDF to JPG Converter](https://toolfrnd.com/tools/pdf-to-jpg)
- [Image Compressor](https://toolfrnd.com/tools/image-compressor)
- [Image Resizer](https://toolfrnd.com/tools/image-resizer)
- [Word Counter](https://toolfrnd.com/tools/word-counter)
- [Case Converter](https://toolfrnd.com/tools/case-converter) - UPPER, lower, camelCase, snake_case
- [Lorem Ipsum Generator](https://toolfrnd.com/tools/lorem-ipsum)
- [Fancy Text Generator](https://toolfrnd.com/tools/fancy-text-generator) - Unicode fonts
- [Password Generator](https://toolfrnd.com/tools/password-generator) - CSPRNG-backed
- [QR Code Generator](https://toolfrnd.com/tools/qr-generator)
- [YouTube Thumbnail Downloader](https://toolfrnd.com/tools/youtube-thumbnail)

### Blog
- [JWT Explained](https://toolfrnd.com/blog/jwt-explained)
- [Base64 Explained](https://toolfrnd.com/blog/base64-explained)
- [How to Calculate BMI](https://toolfrnd.com/blog/how-to-calculate-bmi)
- [SIP vs Lump Sum](https://toolfrnd.com/blog/sip-vs-lump-sum)
- [10 Free Developer Tools 2026](https://toolfrnd.com/blog/top-free-developer-tools-2026)
- [GTA 6 Content Creator Toolkit](https://toolfrnd.com/blog/gta-6-content-creator-tools)

## Tech Stack

- Vanilla HTML5, CSS3, JavaScript (ES6+)
- No framework, no build step
- jsPDF for PDF generation
- pdf.js for PDF rendering
- Web Crypto API for hashing
- Canvas API for image processing
- FileReader API for local file handling
- Hosted on Cloudflare Pages

## Project Structure

```
toolfrnd/
├── index.html              # Homepage
├── 404.html                # Custom 404 page
├── _redirects              # Cloudflare Pages redirects
├── sitemap.xml             # SEO sitemap
├── robots.txt              # Search engine rules
├── llms.txt                # AI crawler guide
├── security.txt            # RFC 9116 security contact
├── ads.txt                 # Ad transparency
├── site.webmanifest        # PWA manifest
├── about.html, contact.html, privacy.html, terms.html, disclaimer.html
├── author/
│   └── asad-ilyas.html     # Author bio
├── blog/
│   ├── index.html          # Blog index
│   └── *.html              # 6 blog posts
├── tools/
│   └── *.html              # 35 tool pages
└── assets/
    ├── css/style.css       # Single stylesheet
    ├── js/consent.js       # GDPR consent management
    └── images/             # Logos, favicons, OG images
```

## Running Locally

Clone and open any HTML file in your browser - that's it. No build step, no dependencies.

```bash
git clone https://github.com/Asadilyas1/toolfrnd.git
cd toolfrnd
# Open index.html in your browser, or use a local server:
python -m http.server 8000
# Visit http://localhost:8000
```

## Deployment

The site deploys automatically to Cloudflare Pages when you push to `main`. Any static host works too (Netlify, Vercel, GitHub Pages, S3).

## Contributing

PRs welcome! If you want to add a new tool:
1. Create the HTML file in `tools/`
2. Follow the existing structure (meta tags, schemas, header, content, footer)
3. Add the tool to `index.html` grid and all mega menus
4. Add the URL to `sitemap.xml` and `llms.txt`
5. Submit a PR

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## Roadmap

Next tools planned:
- Grade Calculator
- GPA Calculator
- Online Timer / Stopwatch / Pomodoro
- Dice Roller, Coin Flip, Random Number Generator
- Online Notepad (autosave)
- Binary Translator
- Pregnancy Due Date Calculator

## License

MIT - See [LICENSE](./LICENSE). You can use this code commercially, modify it, and distribute it. Attribution appreciated but not required.

## Author

**Asad Ilyas** - Solo developer in Lahore, Pakistan.

- Website: [toolfrnd.com](https://toolfrnd.com)
- Author bio: [toolfrnd.com/author/asad-ilyas](https://toolfrnd.com/author/asad-ilyas)
- X / Twitter: [@ToolFrnd](https://x.com/ToolFrnd)
- Dev.to: [@asadilyas](https://dev.to/asadilyas)
- Hashnode: [@asadilyas](https://hashnode.com/@asadilyas)
- LinkedIn: [tool-frnd-100655450](https://www.linkedin.com/in/tool-frnd-100655450/)

## Why Open Source?

I built Toolfrnd to replace tool sites that treat users as products. Open-sourcing the code is the logical extension: anyone can audit that no data is being exfiltrated, anyone can self-host for extra privacy, anyone can fix or add a tool.

If this project helped you, please consider:
- Starring the repo
- Sharing [toolfrnd.com](https://toolfrnd.com) with others
- Opening an issue if you spot a bug
- Opening a PR if you want to add a tool

## Related Links

- [Toolfrnd Blog](https://toolfrnd.com/blog/)
- [Privacy Policy](https://toolfrnd.com/privacy)
- [Terms of Service](https://toolfrnd.com/terms)
- [Disclaimer](https://toolfrnd.com/disclaimer)
