# Gerasimos Giachos Portfolio

A static Astro portfolio for public, sanitised professional content. The site uses a compact editorial system with three native colour themes, a clear career-path timeline, expandable experience and project cards, and an evidence-grounded adaptability profile. It ships without client-side JavaScript, analytics, cookies, or third-party runtime requests.

## Content architecture

- Strict TypeScript data modules supply the profile, projects, experience, education, working principles, contact details, and reviewed public-claim identifiers.
- The page moves from career path to professional experience before the project case studies, making the progression from mechanical engineering to applied machine learning explicit.
- Each project is a native `<details>` case study with: Problem, My contribution, System flow, Methodology, Engineering decisions, Validation, Result, Boundary, and Evidence.
- The public résumé uses the supplied one-page Research Engineer CV design, with the phone number removed for the public site.
- Project disclosures start closed to keep the initial render light; every case study remains available by pointer and keyboard without JavaScript.
- Non-project sections pair short summaries with contribution detail, focus areas, selected work, concrete working practices, and contact context.
- Labelled narratives read as standalone sentences, without dangling colons or repetitive “Built…” openings.
- Public content audits reject private source locators, unapproved links, unsupported proof claims, and résumé privacy leaks in both source and generated output.

## Toolchain

- Node.js 24
- npm 11
- Astro 7.1.5
- TypeScript 6.0.3 in strictest mode
- Vitest, Playwright, axe-core, and Lighthouse CI

## Local commands

```bash
npm ci
npm run check
npm test
npm run build
PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e
CHROME_PATH=/usr/bin/chromium npm run lighthouse
```

Run the complete deterministic application gate with:

```bash
PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium npm run verify
```

`npm run lighthouse` performs three mobile runs and fails unless the median category scores are at least 0.95, median LCP is below 2.5 seconds, and median CLS is below 0.1.

Production deploys from `main` through GitHub Actions to [gerasimosg.github.io](https://gerasimosg.github.io/).
