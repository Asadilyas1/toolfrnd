# Changelog

All notable changes to Toolfrnd will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Dice Roller, Coin Flip, Random Number Generator, Random Name Picker
- Online Timer, Online Stopwatch, Pomodoro Timer
- Online Notepad with autosave
- Character Counter
- Binary Translator

## [1.2.0] - 2026-12-12

### Added - 12 New US/UK/Global Tools
- **US Mortgage Calculator** - full PITI breakdown with PMI, property tax, HOA, amortization
- **US Paycheck Calculator** - 2026 IRS federal brackets, FICA, all 50 states + DC
- **UK Salary Calculator 2026/27** - HMRC rates, England/Wales/NI + Scotland bands, NI, pension, student loans Plan 1/2/4/5/PGL
- **Health Metrics Hub** - BMI + BMR + TDEE + Macros (metric and imperial), Mifflin-St Jeor formula
- **Pregnancy Due Date Calculator** - from LMP, conception, IVF transfer or ultrasound
- **GPA Calculator** - US 4.0 scale with weighted honors/AP, semester and cumulative GPA
- **UK Stamp Duty Calculator 2026/27** - SDLT with first-time buyer relief, surcharges
- **Crypto Tax Calculator 2026** - IRS 1099-DA compliant, LTCG brackets, NIIT, state tax
- **Grade Calculator** - what score do I need on final exam
- **401(k) Retirement Calculator** - compound growth, employer match, 4% rule retirement income
- **Auto Loan Calculator** - monthly car payment with sales tax, trade-in, dealer fees
- **Compound Interest Visual** - year-by-year growth chart, Rule of 72, APY

### Added - 12 Companion Blog Posts
- Mortgage Calculator Guide 2026: PITI, Amortization and How Interest Really Works
- 2026 Federal Tax Brackets USA: How Much Will You Actually Owe?
- UK Take-Home Pay 2026/27: Income Tax and NI Explained
- BMI vs BMR vs TDEE: Complete Weight Loss Math Guide 2026
- Pregnancy Week by Week: Complete Guide to 40 Weeks
- How to Calculate GPA: Complete US College and High School Guide 2026
- UK Stamp Duty 2026/27: Complete First-Time Buyer Guide
- Crypto Tax 2026: IRS 1099-DA New Rules and Capital Gains Explained
- What Grade Do I Need on the Final Exam?
- 401(k) vs Roth IRA 2026: Which Retirement Account Should You Pick?
- Auto Loan Guide 2026: APR, Terms and Getting the Best Rate
- Compound Interest Explained: The 8th Wonder of the World (With Math)

### Changed
- Homepage brand: 35+ tools updated to 47+ tools
- Homepage: added 12 new tool cards to the grid
- Homepage: mega-menu and footer updated with 12 new tools
- Blog index: added 12 new blog post cards
- All 35 existing tool pages: mega-menu Calculators column expanded with 12 new tools
- All 35 existing tool pages: footer Calculators section expanded with 12 new tools
- Sitemap.xml: 24 new URLs added (12 tools + 12 blogs)

### SEO
- Pivot from Asia-focused content to USA/UK/Europe targeting
- All 12 new tools have WebApplication, BreadcrumbList, HowTo, FAQPage, Speakable schemas
- All 12 new blogs have Article, BreadcrumbList schemas
- 2,500-3,800 words per new tool page
- 1,800-3,000 words per new blog post

## [1.0.1] - 2026-12-09

### Added
- F6S follow badge in footer linking to the Tool Frnd F6S member profile

### Launch
- Toolfrnd launched on Product Hunt on 2026-12-09

## [1.0.0] - 2026-12-03

### Added - Initial Public Release
- **35 browser-based online tools** across calculators, developer, converters, image/PDF, text
- **4 new unit converter tools:** cm to inches, kg to lbs, Celsius to Fahrenheit, feet to meters
- **7 blog posts:** JWT Explained, Base64 Explained, How to Calculate BMI, SIP vs Lump Sum, Top Free Developer Tools 2026, GTA 6 Content Creator Toolkit, Blog Index
- **Schemas on every tool page:** WebApplication, BreadcrumbList, HowTo, FAQPage, Speakable (AEO)
- **GDPR Consent Mode v2** for Google Analytics
- **Open Graph + Twitter Card** meta tags
- **Sitemap, robots.txt, llms.txt** for crawler guidance
- **AI crawler allowlist** (ChatGPT, Claude, Perplexity, Gemini, etc.)
- **Author bio page** with Person schema and sameAs chain
- **MIT License**
- **PWA manifest** for installability
- **Core SEO 2026 properties:** isAccessibleForFree, inLanguage, dateModified, softwareVersion

### Content
- Average 1,500-2,500 words per tool page
- 7+ FAQ questions per tool
- Step-by-step How-To guides
- 6+ related tools cross-linked per page
- Named author (Asad Ilyas) on every tool and blog post

### Tech
- Vanilla HTML5, CSS3, JavaScript (ES6+)
- No build step, no bundler
- jsPDF for PDF generation
- pdf.js for PDF rendering
- Web Crypto API for hashing
- Canvas API for image processing
- Cloudflare Pages hosting

### Documentation
- README.md with all 35 tools listed
- CONTRIBUTING.md with contribution guidelines
- SECURITY.md with vulnerability reporting policy
- Issue templates (bug report, feature request)
- Pull request template

## [0.1.0] - 2026-11-11

### Added
- Initial site launch with 31 tools
- Blog section with 5 posts
- Core pages: About, Contact, Privacy, Terms, Disclaimer
- Deployed to toolfrnd.com via Cloudflare Pages

---

[Unreleased]: https://github.com/Asadilyas1/toolfrnd/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/Asadilyas1/toolfrnd/releases/tag/v1.2.0
[1.0.1]: https://github.com/Asadilyas1/toolfrnd/releases/tag/v1.0.1
[1.0.0]: https://github.com/Asadilyas1/toolfrnd/releases/tag/v1.0.0
[0.1.0]: https://github.com/Asadilyas1/toolfrnd/releases/tag/v0.1.0
