<div align="center">

# Pushpan Saha — Portfolio

</div>

Personal portfolio built with Next.js, [shadcn/ui](https://ui.shadcn.com/) and [Magic UI](https://magicui.design/), styled with Tailwind CSS. Based on the open-source [dillionverma/portfolio](https://github.com/dillionverma/portfolio) template (MIT).

## Features

- All content lives in **one file**: [`src/data/resume.tsx`](./src/data/resume.tsx) — name, bio, avatar, skills, education, projects, interests, contact links
- Blog powered by MDX + [Content Collections](https://www.content-collections.dev/) (no posts yet — see below)
- Light / dark theme toggle, responsive layout, animated dock navigation
- Ready to deploy on Vercel

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm lint:fix`.

## Editing your content

Open `src/data/resume.tsx` and change what you need:

| Field                | What it controls                                                   |
| -------------------- | ------------------------------------------------------------------ |
| `name`, `initials`   | Hero heading ("Hi, I'm …"), avatar fallback, page titles           |
| `url`                | **Set this to your deployed domain** — used for SEO / Open Graph   |
| `location`           | Shown under the hero description                                   |
| `description`        | One-line tagline in the hero and in meta tags                      |
| `summary`            | "About" section — Markdown is supported (links, paragraphs)        |
| `avatarUrl`          | Profile picture in `public/` (replace `public/avatar.png`)         |
| `skills`             | Chips in the Skills section; icons are optional React components   |
| `education`          | `start` / `end` are optional — blank values are simply hidden      |
| `projects`           | Cards with image, tech tags and links (`image` or `video`)         |
| `interests`          | Timeline items in the "Away from the keyboard" section             |
| `contact`            | Email plus the social links shown in the dock and contact box      |

### Adding a blog post

Create a file in `content/`, e.g. `content/my-first-post.mdx`:

```mdx
---
title: "My first post"
publishedAt: "2026-11-30"
summary: "A short teaser shown in the blog list."
content: "A slightly longer description used for meta tags."
---

Post body in Markdown / MDX…
```

The Blog page automatically lists new posts and shows "No blog posts yet" until then.

### Adding work experience later

The upstream template has a "Work Experience" accordion section. If you want it back, restore `src/components/section/work-section.tsx` from the [original repo](https://github.com/dillionverma/portfolio), add a `work` array to `DATA`, and render `<WorkSection />` in `src/app/page.tsx`.

## Project structure

```
content/                  MDX blog posts
public/                   avatar, project images, fonts
src/app/                  Next.js app router pages (home, blog)
src/components/           UI + Magic UI components and page sections
src/data/resume.tsx       ← your content
```

## License

MIT — see [LICENSE](./LICENSE).
