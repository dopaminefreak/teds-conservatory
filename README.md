# Ted's Conservatory

A personal literary archive for poetry, personal essays, and short stories. The site is built with Astro and Markdown, and is designed to deploy to GitHub Pages at no cost.

> words wrote by me, words spoken from soul

## Writing and publishing

Add writing directly on GitHub, from a computer or phone:

1. Choose **New poem**, **New essay**, or **New short story** below. Sign in to GitHub if asked.
2. In the filename field, enter a short name ending in `.md`, such as `the-open-window.md`.
3. Paste the short template below, fill in your title, slug, and date, then add your writing under the closing `---`. Keep `status: draft` while working; change it to `published` when you want it on the site.
4. Choose **Commit changes**. Published writing appears after the site rebuilds.

**Start a new file:** [New poem](https://github.com/dopaminefreak/teds-conservatory/new/main/src/content/writing/poetry) · [New essay](https://github.com/dopaminefreak/teds-conservatory/new/main/src/content/writing/essays) · [New short story](https://github.com/dopaminefreak/teds-conservatory/new/main/src/content/writing/short-stories)

Paste this at the top of the new file, replacing the example values. Use the matching `form` value for the kind of writing:

```md
---
title: "Your title"
slug: your-unique-title
form: poetry
publishedAt: 2026-12-13
status: draft
---

Write your piece here.
```

For essays use `form: essay`; for short stories use `form: short-story`. Replace the example date with the publication date (`YYYY-MM-DD`). The filename and `slug` should be unique and use lowercase letters and hyphens. Optional details can be added below `form`: `subtitle: "A subtitle"`, `categories:` followed by one or more valid categories (`Nature`, `Philosophy`, `Love`, `Identity`, `Society`, `Personal Reflections`), `tags: [tag-one, tag-two]`, `featured: true`, or `authorNote: "A note for readers"`.

Use Markdown for the writing. To preserve poetry line breaks, put two spaces at the end of each line and leave a blank line between stanzas. Essays and stories can use blank lines between paragraphs, `##` for headings, `*italics*`, and `**bold**.

To edit a piece later, open its `.md` file in the same folder and choose **Edit**. To remove it, choose **Delete this file** and commit the change. Drafts are not shown on the site.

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
