# The Dental Journal

Website for The Dental Journal, a student-led dental education initiative. Built by VEXOVA.

## Run it locally

Needs Node 22.23.4 or newer (24 recommended).

    npm install
    npm run dev

Then open http://localhost:4321/The-Dental-Journal/

## Publish

In the GitHub repo, set **Settings > Pages > Source** to **GitHub Actions** once. After that, every push to `main` publishes the site.

## Where things are

| To change | Edit |
|---|---|
| Anything, without code | See `docs/EDITING.md` |
| Articles | `src/content/articles/*.md` |
| Initiatives | `src/content/initiatives/*.md` |
| Quiz, questions, resources, facts | `src/data/*.json` |
| Instagram, email, form key, draft labels | `src/data/site.json` |
| Page text | `src/pages/` |
| Colours, type and spacing | `src/styles/global.css` |
| Logo artwork | `src/components/Logo.astro`, `src/data/logo.json` |

An article needs at least one source and a `sourcesChecked` date, or the build stops. Add `reviewedBy` once a dental professional has approved it.
