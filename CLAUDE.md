# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint (next/core-web-vitals via .eslintrc.json) — runs clean
```

No test suite exists. `npm run lint` works (an `.eslintrc.json` extending `next/core-web-vitals` exists) and passes clean — 0 errors, 0 warnings. Builds still do not block on lint (`eslint.ignoreDuringBuilds: true` in `next.config.js`), so lint is a real, passing, non-build-blocking check.

Build-time data scripts (run manually when source data changes):
```bash
node scripts/fetch-icespy.mjs          # Validate iceberg mock data files exist in public/data/icebergs/
```

`scripts/` contains nothing else — `build-tanzania-data.mjs` was deleted along with the Tanzania map assets.

## Post-change maintenance protocol

After completing any substantive change (adding/removing/renaming a page, component, dependency, data file, script, or feature), spawn maintenance subagents to keep the repo coherent. Run **rot-sweeper first** (it changes code), then **claudemd-maintainer** and **docs-syncer** — those two own disjoint files and can run in parallel — to document the settled state:

1. **rot-sweeper** — find and remove whatever the change deprecated: now-unused dependencies, orphaned files/components/styles, dead exports, stale config/scripts. It verifies references across ALL file types (`.js`/`.jsx`/`.ts`/`.tsx`/`.css`/`.json`/`.mjs` + `package-lock`) and confirms `npm run build` passes before declaring done; it surfaces untracked/unrecoverable or load-bearing deletions for human confirmation instead of auto-deleting.
2. **claudemd-maintainer** — re-read the changed files and update `CLAUDE.md` so every claim (file inventory, the data-driven table, architecture notes, commands) matches reality.
3. **docs-syncer** — update `README.md`, `data/ADDING_CONTENT.md`, and any affected code comments/inline docs.

Invoke them via the Agent tool with `subagent_type` set to those names (definitions live in `.claude/agents/`), or carry out the same three responsibilities inline. Always finish with a successful `npm run build`.

## Environment Variables

Needed in `.env.local` for the view counter to function:
```
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
```

Without these the view counter silently returns `null` — the site works fully otherwise. No `.env.local` currently exists in the working tree.

## Architecture

This is a **Next.js 14 personal portfolio** site deployed on Vercel at `roshan.codes`, fully redesigned to a **brutalist system** (see Styling). It is mostly statically generated (`getStaticProps`), with three server-side exceptions:

- `pages/feed.xml.js` — uses `getServerSideProps` to stream an Atom feed (20 newest posts) directly
- `pages/sitemap.xml.js` — same streaming pattern; emits 51 URLs (10 static routes + every post, tag, and series page) derived from `lib/posts-index` at request time, so new content needs no code change
- `pages/api/view/[slug].js` — edge-runtime Upstash Redis view counter

The `output: 'export'` option was intentionally removed from `next.config.js` to keep API routes and ISR alive on Vercel. All images are local assets under `public/` — blog media renders as plain `<img>`/`<video>` from relative paths, and profile/figure assets are static files in `public/`. `next/image` is not imported anywhere, so the `images` block in `next.config.js` (imgix `remotePatterns` + `unoptimized: true`) is currently inert.

Every page renders inside **`components/Layout.js`** — the shared chrome: skip link, nav header built from `data/site.json` `routes`, `<main>`, and a footer with a rotating poem line from `data/footerPoems.json` plus `data/site.json` `footerLinks`. It replaced the deleted `components/Footer.js`. There is no other layout component.

### Content is data-driven — edit JSON, not JSX

Almost all site content lives in `data/`. For a quick-reference on adding content, see `data/ADDING_CONTENT.md`. The mapping:

| File | Drives |
|---|---|
| `data/site.json` | Owner name, resume URL, GitHub/LinkedIn, meta strings, nav routes + footer links (`components/Layout.js`), console easter egg |
| `data/research-footprints.json` | Homepage Research table rows (`bridgeTitle`/`bridgeSub` supply the "What" column; the one entry without them gets hardcoded Statewide Database copy). Fields: `slug`, `label`, `href`, optional `bridgeTitle`/`bridgeSub` |
| `data/person.json` | schema.org `Person` JSON-LD emitted by `components/PersonSchema.jsx` on `/` and `/about` |
| `data/projects.json` | `/projects` page table (`pages/projects.js`) **and** the homepage Featured Projects table (first 5 entries, via `slice(0, 5)` in `pages/index.js`). Optional `href` field: internal link for the project name — homepage prefers `href` over `github`; `/projects` prefers `github` |
| `data/publications.json` | Homepage Publications section — entries with `null` title or empty `bullets` are filtered out in `pages/index.js` (the Provisional Patent entry has empty `bullets`, so it is never rendered) |
| `data/impact.json` | Homepage hero fact-list numbers + `/tanzania` impact table (counter values, labels, number formats) |
| `data/tanzania/timelineEvents.js` | The 18 entries on `/tanzania` — `date`/`title`/`description` only |
| `data/icebergs/page.json` | `/icebergs` hero copy + stat labels — the file now contains only the `hero` block |
| `data/sprint.md` | Single-line sprint label shown in the homepage "Now" section |
| `data/footerPoems.json` | Footer poem rotation lines (shared by `components/Layout.js` and tty.js) |
| `public/blog/*.md` | All blog routes — parsed with `gray-matter` at build time |

### Blog System

Blog posts are Markdown files in `public/blog/` named with a numeric prefix (`23_dagster_drop_and_walk_away.md`). The number determines sort order.

Required frontmatter: `title`, `date`, `description`, `category` (one of: Tech, Poetry, Essay, Fiction), `tags` (YAML list). Optional: `series`, `seriesLabel`, `recite`.

**`lib/posts-index.js`** is the single source of truth for blog data at build time. It exports:
- `getAllPosts()` — reads all `.md` files, enriches, sorts newest-first
- `getTagUniverse()` — all unique tags derived from post frontmatter
- `getSeriesUniverse()` — all unique series as `{slug, label}[]`
- `getCategoryUniverse()` — all unique category strings

Tag and series pages (`/tags/[tag]`, `/series/[series]`) are generated dynamically from `getTagUniverse()` / `getSeriesUniverse()` in `getStaticPaths` — **no code change needed when adding new tags or series**. Just write the frontmatter.

`lib/related.js` scores related posts: +2 same category, +1 per shared tag, tiebroken by recency.

`.mp4` image srcs render as `<video>` elements (the `img` override in the `ReactMarkdown` component in `pages/blog/[slug].js`). YouTube links are plain links — no iframe embeds. Code blocks get syntax highlighting: `rehype-highlight@^7` (which pulls in lowlight 3 / highlight.js grammars) is passed as `rehypePlugins={[rehypeHighlight]}` to the `ReactMarkdown` in `pages/blog/[slug].js`, so fenced blocks get `.hljs-*` token classes at build time; unknown fence languages (e.g. ```env) are skipped silently. No highlight.js CSS theme is imported — the theme is the hand-written `.hljs-*` block in `styles/globals.css` (see Styling). `recite` frontmatter is still enriched by `lib/posts-index` but no component consumes it (ReciteCursor was deleted).

The blog index (`pages/blog.js`) is a plain post-list — no filters, category chips, or cover glyphs. `components/blog/` contains only `ViewCount.jsx`; CoverGlyph, ReciteCursor, ScrollProgress, and `lib/cover.js` were deleted.

### Homepage

`pages/index.js` is a single brutalist page of drawn-box sections: hero (`h1` + fact-list, numbers from `data/impact.json`), Now (sprint from `data/sprint.md`; ISR `revalidate: 300`), Research table (`data/research-footprints.json`), Featured Projects table (first 5 entries of `data/projects.json`), Publications (`data/publications.json`), Writing post-list (5 newest via `lib/posts-index`), and Contact. The old hero tile deck is gone — `components/hero/` (MissionControl, DualGlobe, GithubActivity, etc.) and `lib/github.js` were all deleted.

### Research Pages (Tanzania & Icebergs)

`/icebergs` no longer renders a map. `pages/icebergs.js` reads `public/data/icebergs/{summary.json,tracks.geojson,forecasts.json}` and `data/icebergs/page.json` at build time and renders plain tables: summary stats, active tracks, and drift forecasts (track × horizon, with the Kalman 1σ ellipse axes as numbers). `data/icebergs/page.json` now contains only the `hero` block (including `statLabels`). All of `components/icebergs/` (IcebergMap, KalmanCone, TimeScrubber, IcebergPanel, HemisphereBridge) was deleted.

Iceberg data is currently mock JSON; `scripts/fetch-icespy.mjs` has commented-out real-pipeline fetch logic for when `ICESPY_RELEASE_URL` is set.

#### `/tanzania` is a masthead + impact table + timeline — no map exists in this repo

`pages/tanzania.js` renders a masthead, an impact counters table (`data/impact.json`), and the timeline as a plain inline `<dl>` over `data/tanzania/timelineEvents.js` — no `getStaticProps`, no map state.

**The interactive map subsystem was deleted entirely** (user-approved rot purge) and now exists only in git history: all of `components/tanzania/`, `data/tanzania/page.json`, `scripts/build-tanzania-data.mjs`, `public/tanzania/` (units.geojson + 75 field photos), and the `maplibre-gl` and `@turf/circle` dependencies are gone. Nothing in this repo renders or serves a map.

The end of the page hands off to `https://map.roshan.codes` (hardcoded as `MAP_URL` in `pages/tanzania.js`) via a plain paragraph link.

> ⚠️ **Unresolved:** `map.roshan.codes` is a Vercel-dashboard alias that historically pointed at `/tanzania`. It is treated as the map's external/future home — `pages/faq.js` and `public/llms.txt` describe it that way — but nothing in this repo serves a map anymore, so until the subdomain is repointed at a real map deployment, that CTA either loops back to this site or dead-ends.

### Global Features (`pages/_app.js`)

- The **⌘K command palette was removed** in the brutalist redesign. `data/site.json` `routes` now feeds the `Layout` nav header instead — when adding a new page, add it to `data/site.json`, not to a component.
- **Console manifest easter egg** — content sourced from `data/site.json` console fields.
- Vercel `<Analytics>` and `<SpeedInsights>` are injected in `_app.js`.

### Machine discoverability (crawlers, LLMs, retrieval agents)

Four pieces, two hand-maintained and two generated:

| Path | Kind | Notes |
|---|---|---|
| `public/llms.txt` | **hand-written** | [llmstxt.org](https://llmstxt.org) format — H1, summary blockquote, prose bio, then link sections (`Research`, `Projects`, `Writing`, `Site`, `Optional`). **Drifts as content is added — update it when adding posts, projects, or publications.** |
| `public/robots.txt` | **hand-written** | Allows all crawlers, disallows `/api/`, names the major AI crawlers explicitly, and points at `/sitemap.xml`. Hardcodes the production domain. |
| `pages/sitemap.xml.js` | generated | Derived from `lib/posts-index` — self-maintaining. |
| `components/PersonSchema.jsx` | generated | schema.org `Person` JSON-LD from `data/person.json` + `data/site.json`, rendered on `/` and `/about`. `sameAs` must hold identity profiles only (not the source repo). |

`/` and `/about` also carry `rel="canonical"`, and `/` advertises the Atom feed via `rel="alternate"`. No Open Graph or Twitter Card tags exist anywhere yet.

Unit counts are aligned at 500 across `data/impact.json`, `data/projects.json`, `public/llms.txt`, and the `about.js` / `faq.js` prose (matching the September 2026 CV). If the deployed count changes, update all four together.

### Styling

One stylesheet: **`styles/globals.css`**, imported in `_app.js`. Its rules are taken verbatim from **`styles/brutalist.html`** — the design source of truth, kept in the repo; if an element is not in that file, it is not on the site. Three colors (`--ink` #1a1a1a on `--paper` #f3f3ee, plus `--faded` #66665e — faded ink, WCAG AA on paper, used only by the `.hljs-*` code-highlighting rules), system monospace stack only, links deliberately unstyled (browser defaults are the accent). Syntax highlighting is typographic, not chromatic: a small `.hljs-*` block makes keywords/titles/sections bold and comments/strings/meta faded (comments also italic) — no hues beyond the one faded-ink gray. **No CSS Modules anywhere**, and no gradients, shadows, border-radius, transitions, animations, webfonts, or icons. Every page section is a drawn box — `.site-header`, `main > section`, and `.site-footer` get `border-bottom` + padding. Primitives: tables (with `.table-scroll`), `dl`, `details`, `.post-list`, `blockquote`, `pre`, forms, `hr`, `.sec-label`, `.cols`, and the skip link.

### Prose pages

`pages/about.js`, `pages/faq.js`, `pages/star.js`, `pages/tty.js`, `pages/privacy.js`, and `pages/404.js` contain inline prose that changes rarely. They are intentionally left as JSX rather than data-driven. `faq.js` uses native `details`/`summary`; `tty.js` renders its terminal as a `<pre>` plus a form using global styles; `404.js` is flush-left with pre art.
