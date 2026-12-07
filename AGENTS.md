# AGENTS.md — jackiewmacharia.dev

## Project Overview
Personal site of Jackie Macharia, Senior Software Engineer: an
introduction, CV, project showcase, and a blog about life experiences,
career, AI, agentic systems, and building for the web. A static Astro
site with all content in the repo, deployed to Netlify at
jackiewmacharia.dev.

## Stack
- **Framework**: Astro (latest) with React integration
- **Language**: TypeScript throughout
- **Styling**: Tailwind CSS v4
- **Content**: MDX + Astro Content Collections
- **Deploy target**: Netlify (jackiewmacharia.dev)
- **Node**: LTS

## Site Sections
1. **Home / Hero** — name, title, short intro, social links (GitHub)
2. **About / CV** — bio, skills, experience timeline
3. **Projects** — showcase of engineering work with stack tags,
   links to GitHub + live URL
4. **Blog** — writing about life experiences, career, AI,
   agentic systems, and building for the web

## Content Collections (typed schemas required)
- `blog` — title, description, publishDate, tags, draft (boolean),
  heroImage (optional)
- `projects` — title, description, stack (string[]), githubUrl,
  liveUrl (optional), image (optional), featured (boolean)

## Design Preferences
- Follows system theme (dark as fallback), with manual light/dark toggle
- Clean, minimal, developer aesthetic — not corporate
- Good typography for long-form reading (blog posts)
- Fast: minimal JS, good Lighthouse scores matter
- Use Astro Paper theme as a starting point or reference,
  adapt freely

## Additional Features
- Syntax highlighting for code blocks (Expressive Code plugin)
- Pagefind for local search
- RSS feed for blog
- Open Graph image generation for blog posts
- sitemap.xml

## Conventions
- All components in TypeScript (.astro or .tsx)
- Blog posts written in MDX
- No external CMS — content lives in the repo as files
- Prefer Astro components for static shells,
  React islands only where interactivity is needed

## Author
Jackie Macharia — Senior Software Engineer
GitHub: github.com/jackiewmacharia
Site: jackiewmacharia.dev
