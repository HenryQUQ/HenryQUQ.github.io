# Chenyuan Qu (Henry)

[chenyuanqu.com](https://chenyuanqu.com) is my personal site. I write software for digital displays and study computer vision in Birmingham.

![Desktop homepage](docs/screenshots/henry-introduction-desktop.jpg)

[See the phone layout](docs/screenshots/henry-introduction-mobile.jpg)

## What is here

- Two photographs and a typographic portrait, with a drawing of Birmingham that keeps local time
- Three projects, including an editable poster with separate text and image layers
- VisualSplit comparisons, a 360+x panorama and four publications with figures, citations and links
- A short biography, news, work history, education and contact details

The site uses Next.js 14, React, TypeScript and Tailwind CSS. The [design notes](docs/design-spec.md) cover layout, motion and accessibility. Edit profile facts in `src/data/site.ts` and record their provenance in [sources](docs/sources.md).

## Local development

Use the repository's Node version, install dependencies, and start the development server:

```bash
nvm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate and export

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

`npm run build` writes the deployable static site to `out/`. To inspect that export locally, run `npm run preview:out` and open [http://localhost:4173](http://localhost:4173).

For a project-site preview, set both public URL values before building:

```bash
NEXT_PUBLIC_BASE_PATH=/project-preview \
NEXT_PUBLIC_SITE_URL=https://example.com \
npm run build
```

## Contact

For research, technology, or collaboration enquiries, email [Chenyuan.Qu@outlook.com](mailto:Chenyuan.Qu@outlook.com).
