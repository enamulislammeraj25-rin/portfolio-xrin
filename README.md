# Md Enamul Islam Bhuiyan Meraj — academic website

Static site built with [Astro](https://astro.build) and plain CSS. No client-side framework; the only script is the small inline mobile-menu toggle.

## Routes

- `/` — home: name, role, selected research, publications, education, interests and tools, awards, contact
- `/portfolio/` — all projects
- `/portfolio/<slug>/` — one page per project (context, role, methods, evidence, publication status, outputs)
- `/cv.pdf` — CV (PDF)
- `/files/<project>/*.pdf` — figure PDFs
- `404`

## Edit content

- Profile, links, education, publications, skills, awards: `src/data/site.ts`
- Projects: `src/data/projects.ts`
- Styles: `src/styles/global.css`
- Images: `public/img/` (WebP; backgrounds in `public/img/bg/` are procedurally rendered)

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs dist/
npm run preview  # serve dist/
```

Deployed on Vercel (`vercel.json`: framework astro, output `dist`, trailing slashes enforced).
