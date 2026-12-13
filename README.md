# Ted's Conservatory

A personal literary archive for poetry, personal essays, and short stories. The site is built with Astro and Markdown, and is designed to deploy to GitHub Pages at no cost.

> words wrote by me, words spoken from soul

## Writing and publishing

Writing lives separately from the site's layout in `src/content/writing/`, arranged by form:

- `poetry/`
- `essays/`
- `short-stories/`

Each Markdown file starts with metadata (YAML frontmatter). For example:

```md
---
title: "A new piece"
subtitle: "Optional subtitle"
slug: a-new-piece
form: poetry
publishedAt: 2026-06-18
categories:
  - Nature
tags:
  - morning
featured: false
status: draft
authorNote: "Optional note shown after the piece."
---

Write the piece here in Markdown.
```

Allowed `form` values are `poetry`, `essay`, and `short-story`. Categories are `Nature`, `Philosophy`, `Love`, `Identity`, `Society`, and `Personal Reflections`; a piece can have more than one. Use `status: draft` while working and switch to `published` when ready. Drafts are excluded from the generated site. Set `featured: true` to make a published work eligible for the homepage feature.

### Add or edit a piece on GitHub (including on a phone)

1. Open the repository on GitHub and navigate to `src/content/writing/` and the appropriate form folder.
2. To add a piece, choose **Add file → Create new file**. Name it with a short, URL-friendly filename ending in `.md`, such as `poetry/a-new-piece.md`. On mobile, use the repository's **+** / **Add file** menu.
3. Paste the frontmatter and writing. Keep the slug unique and use an ISO date (`YYYY-MM-DD`). For poetry, use two spaces at the end of each line to preserve line breaks in Markdown, and a blank line between stanzas.
4. Commit the file with `status: draft` to keep it off the public site. When ready, edit the file, set `status: published`, and commit. The site redeploys automatically.
5. To revise a work, open its file and choose **Edit**. To remove it, use the file's **Delete this file** action and commit the change.

You can also create a file from a local editor and push it to the same folder. A private administration dashboard is intentionally not included: GitHub Pages serves static files and cannot securely host server-side login or editing. GitHub's repository permissions and file editor are the free publishing workflow.

## Run locally

Requires Node.js 22.23.4 or newer. Run:

```sh
npm install
npm run dev
```

Astro's development server prints the local URL. To verify the production output:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

The included `.github/workflows/deploy.yml` builds and publishes the site on pushes to `main`. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The first successful workflow publishes the site at:

`https://dopaminefreak.github.io/teds-conservatory/`

The project name is configured as Astro's base path in `astro.config.mjs`, so internal links and assets work from this free project subdomain. No custom domain, paid hosting, API, database, or CMS is required. Since the repository is public for free GitHub Pages hosting, its source and Markdown content are public.

## Content notes

There are no demonstration pieces in the writing folders. Add your own work using the Markdown format above; the archive displays an empty-state message until you publish a piece. The autobiography page contains clearly marked placeholders; no personal history has been invented.
