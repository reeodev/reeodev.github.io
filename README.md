<p align="center">
  <img src=".github/assets/banner.svg" alt="Reeodev — design and development references" width="100%">
</p>

<p align="center">
  <a href="https://reeodev.github.io"><img src="https://img.shields.io/badge/live-reeodev.github.io-1391c4" alt="Live site"></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/Fumadocs-16-0ea5e9" alt="Fumadocs 16">
  <img src="https://img.shields.io/badge/Mantine-7-339af0?logo=mantine&logoColor=white" alt="Mantine 7">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/license-MIT-22c55e" alt="MIT license">
</p>

A curated library of **500+ links** for design and front-end work — tools, libraries,
illustrations, UI references and readings, kept in one searchable place. No sign-up,
no paywall.

## Topics

| Topic | What's inside |
| --- | --- |
| [General](https://reeodev.github.io/resources/General_Elements/Design/FreeIll) | Design tools, fonts, illustrations, UI references, AI tools, readings, free hosting |
| [HTML](https://reeodev.github.io/resources/HTML_UI/animations) | Animations, scroll and hover effects, text effects, charts, HTML utilities |
| [CSS](https://reeodev.github.io/resources/CSS_Tools/generative) | Generators for art and type, box and text shadows |
| [JavaScript](https://reeodev.github.io/resources/Javascript_Tools/javascript_utili) | Libraries and tools for TypeScript, code quality, builds, forms, payments |
| [React](https://reeodev.github.io/resources/React_Utils/React/reactCss) | CSS frameworks, utilities, state, React Native and readings |
| [Vue](https://reeodev.github.io/resources/Vue_Utils/vueUI) | UI frameworks, data visualisation, inputs, utilities |

## Stack

Next.js 16 (App Router, static export) · Fumadocs 16 for content and search ·
Mantine 7 and Tailwind CSS 4 for UI · TypeScript · deployed to GitHub Pages.

## Getting started

Node.js 24 and Yarn 1.22.22.

```sh
corepack enable
yarn install --frozen-lockfile
yarn dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `yarn dev` | Dev server with hot reload |
| `yarn build` | Static export to `out/` (runs the Windows export fix afterwards) |
| `yarn start` | Preview the built `out/` directory |
| `yarn typecheck` | `next typegen` plus `tsc --noEmit` |

## Writing content

Articles live in `content/resources/<Category>/` as `.mdx` (or `.md`). Folder and file
names form the public URLs, casing included, so rename deliberately.

```mdx
---
title: 👤 Shadow
heading: "Shadow"
---

Optional intro text.

## Box shadows
### - CSS Scan
[https://getcssscan.com/css-box-shadow-examples](https://getcssscan.com/css-box-shadow-examples)
![preview](/img/cssScanShadow.jpg)
```

Every folder can hold a `meta.json` that pins the sidebar order; `"..."` leaves the
remaining pages after the listed ones:

```json
{
  "pages": ["General_Elements", "HTML_UI", "CSS_Tools", "Javascript_Tools", "React_Utils", "Vue_Utils", "..."]
}
```

Search is generated from the same source and served as a static index at
`/api/search/index.json`, so new pages need no extra registration.

## Settings

| Setting | Where |
| --- | --- |
| Site name, description, repo link | `lib/site.ts` |
| Canonical origin | `SITE_URL` env var, defaults to `https://reeodev.github.io` |
| Static export, `trailingSlash`, unoptimized images, MDX | `next.config.mjs` |
| Accent colours (light `hsl(200 90% 36%)`, dark `hsl(68 82% 65%)`) | `app/globals.css` |
| Menu and topic links | `lib/navigation.tsx` |
| Google Search Console token | `app/layout.tsx` |
| Content schema (`title`, optional `heading`) | `lib/source.ts` |

## Deployment

Pushing to `main` (or opening a pull request) runs `.github/workflows/ci.yml`: it
type-checks, builds the static site, then publishes `out/` to the `gh-pages` branch.
`public/.nojekyll` keeps Next.js assets from being filtered by GitHub Pages.

Building on Windows can emit `.txt` export files in nested folders; `postbuild` repairs
the paths so the deployed site works.

## License

[MIT](LICENSE) © 2024–present Reemo Ng
