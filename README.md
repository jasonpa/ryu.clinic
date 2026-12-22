# Ryu Clinic

Source code for [**ryu.clinic**](https://ryu.clinic), the website of Ryu Clinic, an acupuncture and herbal medicine clinic serving Coquitlam, Port Moody, and the greater Vancouver area in British Columbia, Canada.

The site is a static [Astro](https://astro.build/) project, styled with the kami design system (plain CSS) plus [Tailwind CSS](https://tailwindcss.com/) for new UI, and deployed to [GitHub Pages](https://pages.github.com/) with GitHub Actions.

Design rules: [DESIGN.md](DESIGN.md) · Current status: [STATUS.md](STATUS.md) · Jekyll → Astro migration notes: [docs/astro-migration/](docs/astro-migration/)

## Overview

The site provides:

- Information on services, practitioner background, hours, and insurance coverage (including ICBC and extended health benefits)
- Online booking and contact entry points
- A patient education library (`/guides/`) and a blog
- Korean-language content for Korean-speaking patients
- Structured data (schema.org), `sitemap.xml`, an Atom feed (`feed.xml`), and an [`llms.txt`](src/pages/llms.txt.ts) file for search and AI discoverability

English and Korean text are mixed in some metadata by design, to support bilingual search coverage.

## Tech Stack

| Area | Technology |
| --- | --- |
| Static site generator | Astro 7 (static output) |
| Markdown | remark/rehype with kramdown-compatible plugins (`src/lib/markdown/`) |
| Styling | kami design system in `public/assets/css/main.css`, Tailwind CSS 4 utilities in `src/styles/global.css` |
| Hosting and CI/CD | GitHub Pages and GitHub Actions |

## Repository Structure

```text
.
├── astro.config.mjs        Site URL, Markdown pipeline, Tailwind
├── public/                 Copied as-is (assets/css/main.css, images, JS, favicon, robots.txt)
├── src/
│   ├── content/
│   │   ├── posts/          Blog posts (Markdown) → /:categories/:slug/
│   │   ├── guides/         Patient guides (Markdown) → front matter permalink
│   │   └── pages/          Markdown pages (FAQ, teams, testimonials, hours & fees)
│   ├── content.config.ts   Front matter schemas
│   ├── data/               hours.yml, services*.yml, projects.yml, site.ts, redirects.mjs, guide categories
│   ├── components/         Header, Footer, Booking, Seo, SiteSchema, ...
│   ├── layouts/            BaseLayout, ArticleLayout, ArchiveLayout
│   ├── lib/                URLs, dates, SEO rules, Markdown helpers
│   ├── pages/              .astro pages, [...path].astro (Markdown routes + old-URL redirects), sitemap/feed/llms.txt
│   └── styles/global.css   Tailwind (no preflight) and design tokens
├── docs/astro-migration/   Migration plan, decisions, URL/SEO comparison, comparison tools
└── .github/workflows/      deploy.yml (master → Pages), build-check.yml (PRs)
```

## Getting Started

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # type check
npm run build     # output in dist/
npm run check:sitemap  # after build: every sitemap URL is an indexable page
npm run preview   # serve dist/
```

## Deployment

Every push to `master` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site with `npm run build` and publishes `dist/` to GitHub Pages. Pull requests run [`build-check.yml`](.github/workflows/build-check.yml) (type check and build, no deploy).

The workflows need no secrets. This repository holds no credentials, and a local build behaves the same as the deployed one.

## Contributing Content

- **Guides:** add a Markdown file to `src/content/guides/` with `title`, `description`, `permalink`, `date` and `order` (the `order` range picks the category on `/guides/`, see `src/data/guide-categories.ts`).
- **Blog posts:** add a file named `YYYY-MM-DD-title.md` to `src/content/posts/`. The URL is `/:categories/:title/`.
- **Hours, services, projects:** edit the matching file in `src/data/`.
- **Moving or removing a page:** add the old URL to `src/data/redirects.mjs`.

Write clinical and benefits information carefully. Content describes general information only and is not medical advice.

## Contributing

This is the production website of a working clinic, so changes are reviewed before they are merged.

1. Open an issue to describe a bug or proposal before starting larger work.
2. Create a feature branch. Do not push directly to `master`.
3. Confirm that `npm run check` and `npm run build` succeed.
4. Open a pull request with a clear description of the change.

Commit messages use a short conventional prefix such as `feat:`, `fix:`, or `docs:`, followed by a description.

## Security

Do not commit secrets, API keys, or patient information. If you find a security issue or exposed personal data, do not open a public issue. Contact the clinic through the [website](https://ryu.clinic/contact/) instead.

## License and Acknowledgments

The text, images, logo, and branding of Ryu Clinic are the property of Ryu Clinic and are not licensed for reuse without written permission. This repository does not currently include an open-source license for site content.

The site was originally built on [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) by Michael Rose (MIT License) with [Jekyll](https://jekyllrb.com/), and now uses [Astro](https://astro.build/) and [Tailwind CSS](https://tailwindcss.com/), both MIT licensed.
