# AGENTS.md — jackiewmacharia.dev

Personal site of Jackie Macharia, Senior Software Engineer: an
introduction, CV, project showcase, and a blog about life experiences,
career, AI, agentic systems, and building for the web. A static Astro
site with all content in the repo, deployed to Netlify at
jackiewmacharia.dev.

## Commands
- `npm run dev` — local dev server
- `npm run check` — type check; `npm run build` runs it first, so a
  type error fails the Netlify deploy

## Conventions
- TypeScript everywhere (`.astro` or `.tsx`)
- Astro components for static shells; React islands only where
  interactivity is needed
- No external CMS: blog posts are MDX in `src/content/blog/`, projects
  are JSON in `src/content/projects/` (schemas in `src/content.config.ts`)
- Blog and Projects links (nav, buttons, RSS) hide themselves while their
  collection is empty; don't hard-code them
- `public/llms.txt` lists Blog and Projects even before they have
  content, on purpose, as a reminder to update it

## Pull requests
- Titles use Conventional Commits: `type(optional-scope): summary`, with
  type one of feat, fix, docs, style, refactor, perf, test, build, ci,
  chore, revert, content (new posts or projects). CI rejects others
- Only squash merges are allowed, so the PR title becomes the commit on
  `main`
- Fill in `.github/pull_request_template.md`
- CI (`.github/workflows/ci.yml`) runs `npm run build`, which includes
  the type check
- Releases are automatic: on each push to `main`, `release.yml` runs
  commitizen (`.cz.toml`) to bump `package.json`, update `CHANGELOG.md`
  and tag `vX.Y.Z` when there are feat/fix/breaking commits. Don't bump
  versions or edit `CHANGELOG.md` by hand
- Renovate (`renovate.json`) opens dependency PRs daily (before 6am UTC); non-major
  updates automerge once checks pass, majors and `0.x` wait for review.
  Runtime `dependencies` updates are titled `fix(deps)` and trigger a
  patch release; devDependencies, Actions, Node and lockfile maintenance
  are `chore(...)` and don't

## Design
- Follows system theme, dark as fallback, with a manual toggle
- Clean, minimal developer aesthetic, not corporate
- Good typography for long-form reading
- Fast: minimal JS, Lighthouse scores matter

## Gotchas
- A deleted post can linger in local builds; clear `.astro/data-store.json`
