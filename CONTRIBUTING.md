# Contributing to Toolfrnd

Thanks for your interest in improving Toolfrnd. Every tool here started as a small fix someone asked for.

## Ways to Contribute

### 1. Report a Bug

Open an issue describing:
- What tool
- What you expected to happen
- What actually happened
- Browser and version

### 2. Suggest a Tool

Open an issue with:
- Tool name
- What problem it solves
- Who the user is (developer, student, parent, etc.)
- Any reference tools you like/dislike

### 3. Add a Tool

Before you start, open an issue first so we agree on scope.

### Project Conventions

**No frameworks.** Vanilla HTML, CSS, JavaScript. If your tool needs a library (like jsPDF, pdf.js), load it from a CDN with an integrity hash.

**No build step.** Any contributor should be able to clone and open a file in a browser. No npm install, no bundler.

**Everything client-side.** Tools must not upload user input to any server. Use browser APIs (Canvas, Web Crypto, FileReader, IndexedDB).

**No tracking of inputs.** Only standard Google Analytics page views are allowed. Don't log, transmit or store what users type into a tool.

### File Structure for a New Tool

Follow the existing structure in `tools/`:

```
tools/your-tool-name.html
```

Each tool page has:
1. **Head:** meta tags, canonical URL, OG tags, Twitter card
2. **Schemas:** WebApplication, BreadcrumbList, HowTo, FAQPage, Speakable (JSON-LD)
3. **Header:** logo + nav with mega menu (copy from existing tool)
4. **Tool UI:** The interactive part
5. **Content article:** 1500+ words explaining what, how, use cases, FAQs
6. **Footer:** standard site footer

### Checklist Before PR

- [ ] Tool file created in `tools/`
- [ ] Added to `index.html` grid cards
- [ ] Added to mega menu in all 50 files (use grep to find existing structure)
- [ ] Added to footer "Converters & More" list in all 50 files
- [ ] Added to `sitemap.xml`
- [ ] Added to `llms.txt` under appropriate category
- [ ] Added to `README.md` tool list
- [ ] 4+ schemas present (WebApplication + Breadcrumb + HowTo + FAQPage)
- [ ] 1500+ words of original content
- [ ] FAQ section with 7+ questions
- [ ] "How to Use" section with numbered steps
- [ ] "Related Tools" section with 6+ internal links
- [ ] All inputs validated; no console errors
- [ ] Tested on mobile and desktop

### Code Style

- Use 2-space indentation in HTML, CSS, JS
- Use double quotes for HTML attributes
- Use single quotes for JavaScript strings
- Prefer `const` and `let` over `var`
- No em-dashes in content
- Descriptive link anchors (not "click here")
- Alt text on all `<img>` tags

### Content Style

- Write for a smart but non-expert reader
- Cite formulas when explaining math
- Add real-world examples (height conversions, body weight, etc.)
- Avoid marketing speak
- Use second person ("you") for instructions
- Use present tense

## Pull Request Process

1. Fork the repo
2. Create a branch named after the tool (`add-base64-encoder`)
3. Make changes; follow the checklist above
4. Test locally (open the tool HTML in a browser; use dev tools console to check for errors)
5. Open a PR with:
   - What the tool does
   - Any new libraries added
   - Screenshot of the tool working

## License

By contributing, you agree your contributions are MIT-licensed.

## Thanks

Every tool here started because someone needed it. Thanks for making the collection useful for the next person.

Asad Ilyas
Founder, Toolfrnd
