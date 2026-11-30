# Aryan Saini — Portfolio

My personal site: full-stack & AI engineer, co-founder of [BaalKavach](https://baalkavach.in). Open to jobs and internships.

## What's on it

- **Hero bento**: who I am, live coding stats and a link to my startup.
- **Selected work**: DocuMind (RAG assistant) embedded live, plus my other projects with GitHub previews.
- **BaalKavach**: what I'm building as co-founder & tech lead, with a preview of the product site.
- **Live stats**: GitHub (repos, languages, contribution calendar), LeetCode and GeeksforGeeks, fetched on the server and refreshed every five minutes, plus a health check of the DocuMind demo.
- **Interactive resume**: every line of my resume in tabs; pick a skill to see where I used it. The PDF is at `/Aryan_Saini_Resume.pdf`.
- Light and dark themes, built from one set of colour tokens (`src/app/globals.css`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

### Optional: GitHub token

`/api/profiles` calls the GitHub API, which allows 60 unauthenticated requests per hour per server. Responses are cached for five minutes; for more headroom set a token with no scopes:

```bash
# .env.local (never commit it)
GITHUB_TOKEN=github_pat_...
```

## Where things live

| Path | What |
|---|---|
| `src/lib/constants.ts` | Name, links, status, projects, coding-profile fallbacks |
| `src/lib/resume.ts` | The resume content shown in the interactive resume |
| `src/app/api/profiles/route.ts` | Live data: GitHub, LeetCode, GeeksforGeeks, DocuMind health |
| `src/components/` | Page sections (`hero`, `projects`, `startup`, `profiles`, `resume`, `contact`) |
| `public/previews/` | Screenshots used when a site can't be embedded |
