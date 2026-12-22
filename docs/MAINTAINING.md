# Maintaining AI Governance Compass

Static React/Vite site on GitHub Pages: EU AI Act and UK AI regulation. Facts live in `src/data/` (each with a source and `lastChecked`), rules in `src/lib/`, tests in `tests/` (`node --test`, no install needed).

## Handling an "update" issue

A weekly job (`.github/workflows/watch.yml`) opens a GitHub issue labelled `update` when an official source changes. An issue is a prompt to look, not an edit.

1. `git pull --rebase` (the weekly job commits to `main`).
2. `gh issue list --label update`, then `gh issue view <n>`.
3. Read the official source itself, not commentary. EUR-Lex pages block scripts; use
   `curl -L -H "Accept: application/xhtml+xml" -H "Accept-Language: eng" http://publications.europa.eu/resource/celex/<CELEX>`
4. If nothing legal changed, say so and close the issue.
5. Otherwise edit `src/data/`, update `lastChecked`, add a `src/data/changelog.js` entry and run `node --test`.
6. Review the diff against the quoted source. Pushing to `main` deploys the live site.

## Notes

- To build locally, copy the repository outside Google Drive (or any synced folder) and run `npm ci && npm run build` there.
- GitHub rejects pushes that expose a private email address; commits use the GitHub no-reply address.
- Pages the weekly job cannot read (the ICO and Ofcom block scripts) are listed in a quarterly reminder issue.
