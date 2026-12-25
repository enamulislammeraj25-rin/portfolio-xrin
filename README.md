# Md Enamul Islam Bhuiyan Meraj — academic website

Static site built with [Astro](https://astro.build) and plain CSS. No client-side framework, only small scripts.

## Routes

- `/`: home (about, path, research, publications, education, skills and awards, contact)
- `/research/` and `/research/<slug>/`: all projects, one page per project
- `/publications/`
- `/cv.pdf`: always the newest CV uploaded in the admin panel
- `/admin/`: admin panel

## Edit content

Open `/admin/` and sign in with a GitHub access key (fine-grained token, only this repository, Contents: read and write).
The panel is [Sveltia CMS](https://sveltiacms.app) 5.22.0 (MIT), stored in `public/admin/cms/`. Its forms are in `public/admin/config.yml`.
Each save is a commit to the branch named there under `backend.branch`, and Vercel then builds the site again.

- Texts: `src/content/` (JSON, written by the panel)
- Uploaded pictures: `public/img/uploads/`. Uploaded PDFs: `public/files/uploads/` and `public/files/cv/`
- Checks at build time: `src/data/load.ts`, `projects.ts`, `site.ts`. If something required is missing, the build stops and the last good version stays online.
- Only in code: colours and layout (`src/styles/global.css`), animations, pile test charts (`src/data/pile-tests.ts`)

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs dist/
npm run preview  # serve dist/
```

Deployed on Vercel (`vercel.json`: framework astro, output `dist`, trailing slashes enforced).
