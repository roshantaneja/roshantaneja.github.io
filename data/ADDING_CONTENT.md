# Site content quick-reference

## New blog post

Create `public/blog/N_slug-title.md` where N is the next integer in sequence (sets sort order).

Required frontmatter:

```yaml
---
title: "Your Post Title"
date: "2026-05-21"
description: "One-sentence summary shown in blog listing."
category: "Tech"          # one of: Tech, Poetry, Essay, Fiction
tags:
  - some-tag
  - another-tag
---
```

Optional frontmatter: `series: "series-slug"`, `seriesLabel: "Human Label"`, `recite: true` (still parsed by `lib/posts-index.js` but currently unused — the recite cursor was removed in the brutalist redesign). Tag and series pages are auto-generated at build time — no code changes needed.

Fenced code blocks with a language tag (```` ```python ````, ```` ```js ````, etc.) get syntax highlighting at build time via `rehype-highlight`. The theme is typographic, not chromatic — bold keywords, faded italic comments — defined in `styles/globals.css`. The highlight.js "common" grammar set is supported (js/jsx, python, bash, sql, yaml, css, and friends); unknown languages are skipped silently, so an untagged or exotic fence just renders plain.

## New publication

Add an entry to `data/publications.json`:

```json
{
  "award": "Best Paper",
  "href": "https://...",
  "title": "Paper Title",
  "bullets": ["Key finding one", "Key finding two"]
}
```

Appears in the homepage Publications section automatically (entries with a null `title` or empty `bullets` are skipped).

## New project

Add to `data/projects.json` (drives the `/projects` table; the **first 5 entries** also appear as the homepage Featured Projects table — reorder to change what's featured):

```json
{
  "slug": "my-project",
  "name": "My Project",
  "pitch": "One-line description of what it does.",
  "role": "built solo",
  "stack": ["nextjs", "python"],
  "github": "user/repo",
  "href": "/my-page"
}
```

`github` may be `null` — the name then renders as plain text instead of a link. `href` is optional: an internal page or blog post the project links to. On the homepage, `href` wins over `github` for the name link; on `/projects`, `github` wins and `href` is the fallback.

## New research site

Add to `data/research-footprints.json`:

```json
{
  "slug": "my-site",
  "label": "Display Label",
  "href": "/my-site",
  "bridgeTitle": "Short Project Title",
  "bridgeSub": "Instrument · Region"
}
```

A row appears in the homepage Research table automatically: `label` links to `href`, and `bridgeTitle` + `bridgeSub` fill the "What" column. Declare both `bridge*` fields for a new site — entries without `bridgeTitle` fall back to a hardcoded Statewide Database description in `pages/index.js`. Then create `pages/my-site.js` for the actual page.

## Update the machine-readable summary (`public/llms.txt`)

`public/llms.txt` is **hand-written** and will drift. After adding a post, project, or publication, add the matching line to the relevant section (`Research`, `Projects`, `Writing`, `Site`, or `Optional`). Rules: absolute `https://roshan.codes/...` URLs, blog slugs keep their numeric prefix (`/blog/23_dagster_drop_and_walk_away`), percent-encode spaces, and every section body must be a bullet list of links — prose only goes in the intro block below the blockquote.

`public/robots.txt` is also hand-written but rarely needs edits. `/sitemap.xml` and the `Person` JSON-LD regenerate themselves; no action needed.

## Change sprint label

Edit the single line in `data/sprint.md`.

## Change site metadata (name, URLs, social links, routes)

Edit `data/site.json`.

## Change homepage hero copy

The hero is inline JSX in `pages/index.js`.

## Change impact counter values

Edit `data/impact.json`. Top-level values: `units`, `people`, `raised_usd`. The `counters` array maps each value `key` to its `label` and number `format`.

## After making changes

After any substantive content or code change, keep the repo coherent: follow the **Post-change maintenance protocol** in `CLAUDE.md`. In short, spawn the maintenance subagents defined in `.claude/agents/` — `claudemd-maintainer` (sync `CLAUDE.md`), `docs-syncer` (sync `README.md`, this file, inline docs), and `rot-sweeper` (remove deprecated deps/files/exports) — or carry out the same responsibilities inline, then finish with a successful `npm run build`.
