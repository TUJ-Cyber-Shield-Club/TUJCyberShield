<div align="center">
  <img src="src/assets/logo-shield.png" width="92" alt="Cyber Shield Club crest" />
  <h1>Cyber Shield</h1>
  <p>Student reporting on digital safety at Temple University, Japan Campus (TUJ).</p>
  <p><a href="https://tujcybershield.com/">English</a> · <a href="https://tujcybershield.com/ja/">日本語</a> · <a href="https://tujcybershield.com/issues/">Issue archive</a> · <a href="https://tujcybershield.com/team/">Meet the team</a></p>
</div>

Cyber Shield Club members investigate scams, privacy issues and security questions that affect students. Each monthly issue pairs reporting with practical steps readers can take, from checking a QR code on a campus poster to spotting a phishing email.

**Have a tip or correction?** Anyone can [message the club on Instagram](https://www.instagram.com/tuj_cyber_shield_club/). Only current TUJ Cyber Shield Club members may contribute to the website or upload official articles. See [Contributing](CONTRIBUTING.md) for details.

[Quick start](#quick-start) · [How it works](#how-it-works) · [Publishing guide](PUBLISHING.md) · [Release checks](#release-checks) · [Deployment](#deployment) · [Rights and credits](#rights-and-credits)

## Quick start

Writers can [publish through GitHub](PUBLISHING.md) without installing anything. For local development, use Git, **Node.js 24** (see [.node-version](.node-version)) and npm. No database, API keys or environment file are required.

```sh
git clone https://github.com/TUJ-Cyber-Shield-Club/TUJCyberShield.git
cd TUJCyberShield
git switch dev
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/) or the address printed by Astro.

| Command | What to expect |
| --- | --- |
| `npm run dev` | Live updates, draft articles and quick search by title, author or topic |
| `npm run build` | Validate article metadata, generate static pages and a sitemap, then index published articles with Pagefind |
| `npm run preview` | Serve the last build locally, including full-text search. Rebuild after edits |

## How it works

[Astro 7](https://astro.build/) turns Markdown and team profiles into static HTML at build time. Monthly issues, topic archives and bylines draw from the same article metadata. Matching filenames pair English and Japanese stories. When a translation is missing, the Japanese edition can show the English story.

Readers can press **Ctrl/⌘ + K** for quick search or search article text on the Articles page. [Pagefind](https://pagefind.app/) searches in the browser. Theme selection changes the homepage artwork and is saved on the device. The About page uses a static crest when interactive 3D would be unsuitable, including when reduced motion is requested.

| Path | What lives here |
| --- | --- |
| [src/content/articles](src/content/articles/) | English and Japanese stories and the shared template |
| [src/content.config.ts](src/content.config.ts) | Required fields, length limits and cover image rules |
| [src/data/team.ts](src/data/team.ts) | Active and graduated members, portraits and byline credits |
| [src/i18n](src/i18n/) | Locale routing and translated interface text |
| [src/pages](src/pages/) and [src/layouts](src/layouts/) | Routes and shared page structure |
| [src/components](src/components/), [src/styles](src/styles/) and [src/scripts](src/scripts/) | Interface, themes and browser interactions |
| [src/assets](src/assets/) and [public](public/) | Optimized artwork and files copied directly to the site |

## Release checks

Run `npm run build`, then `npm run preview`. If validation fails, compare the named file and field with the [article template](src/content/articles/_TEMPLATE.md).

- Switch between English and Japanese on the changed page. Check narrow and wide screens in both themes.
- Navigate by keyboard, open search, and try a phrase from the body of a published article on the Articles page.
- For a new issue, check story order, covers, source links and author profiles. Confirm drafts are absent from the production preview.

## Deployment

Review changes on `dev` before merging into `main`. Cloudflare Pages builds production from `main` using `npm run build` and serves `dist/` at [tujcybershield.com](https://tujcybershield.com/). Check **Workers & Pages → tujcybershield → Deployments** for the deployed commit and build log, then verify the changed URLs on the live site. The [Pages address](https://tujcybershield.pages.dev/) is a fallback.

## Rights and credits

Designed and built by Carl Masters for the TUJ Cyber Shield Club. Articles credit their authors, including [graduated members](https://tujcybershield.com/team/). Libre Franklin, Source Serif 4 and JetBrains Mono are self-hosted via Fontsource.

This repository has no general open-source license. Ask the relevant rights holder before reusing code, reporting, photographs or artwork unless an applicable license or law permits the use. Third-party dependencies retain their own licenses.

[Privacy notice](src/pages/%5B...lang%5D/privacy.astro) · [Terms of use](src/pages/%5B...lang%5D/terms.astro)
