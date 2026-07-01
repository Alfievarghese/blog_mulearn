# Blackline Blog

A full-fledged Next.js blog application built for the muLearn blog challenge. The design intentionally avoids the usual generic SaaS gradient/card look: it uses an editorial layout, sharp black borders, paper-like texture, expressive serif headlines, compact UI typography, and high-contrast lime/coral accents.

## Features

- Server-rendered homepage content using the Next.js App Router
- Dynamic article pages at `/posts/[slug]`
- Typed blog post data with metadata, categories, excerpts, and article bodies
- Client-side search across title, author, category, and excerpt
- Category filters with active states
- Save/read-later interaction state
- Responsive Tailwind CSS layout for desktop and mobile
- SEO metadata for the homepage and individual article routes
- Accessible labels, semantic links, visible focus states, and readable contrast

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- `next/font` for Fraunces and Space Grotesk

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful Scripts

```bash
npm run dev
npm run build
npm run lint
```

`npm run build` creates the static export in `out/`, which is what GitHub Pages deploys.

## Project Structure

```text
app/
  components/
    blog-app.tsx      # interactive homepage surface
    icons.tsx         # small inline SVG icon set
  data/
    posts.ts          # typed post data and mock async fetch helpers
  posts/[slug]/
    page.tsx          # dynamic article route
  layout.tsx          # metadata and font setup
  page.tsx            # SSR homepage entry
```

## Challenge Coverage

- SSR: the homepage awaits `getPosts()` in a server component before rendering the blog UI.
- Dynamic routing: each post is available through `/posts/[slug]`.
- Search: the archive filters instantly by query.
- Tailwind UI: the interface is responsive and uses a custom visual system instead of default starter styling.
- SEO/accessibility: pages include metadata, semantic structure, accessible labels, and keyboard-visible focus styles.

## GitHub Pages

The repo includes `.github/workflows/deploy-pages.yml` and exports a static site for GitHub Pages.

Repository settings required:

1. Go to GitHub `Settings -> Pages`.
2. Set `Source` to `GitHub Actions`.
3. Push to `main`.

For the repository `blog_mulearn`, the site will publish under `/blog_mulearn/`.
