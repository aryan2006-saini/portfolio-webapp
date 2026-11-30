# Aryan Saini — Portfolio

**Live: [iamaryansaini.netlify.app](https://iamaryansaini.netlify.app)**

[![Live site](https://img.shields.io/badge/live-iamaryansaini.netlify.app-d4ff3a?style=flat-square&labelColor=111)](https://iamaryansaini.netlify.app)
[![Netlify](https://img.shields.io/badge/deployed%20on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://iamaryansaini.netlify.app)
![Next.js](https://img.shields.io/badge/Next.js-16-000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)

My personal site: full-stack & AI engineer, co-founder and tech lead of [BaalKavach](https://baalkavach.in). **Open to jobs & internships.**

| | |
|---|---|
| Live site | https://iamaryansaini.netlify.app |
| Resume (PDF) | https://iamaryansaini.netlify.app/Aryan_Saini_Resume.pdf |
| Resume (page) | https://iamaryansaini.netlify.app/Aryan_Saini_Resume |
| DocuMind demo | https://documind-twp8.onrender.com (free tier, may take ~30 s to wake up) |
| Email | aryansaini8773@gmail.com |
| Phone | +91 7380922566 |
| GitHub | [@aryan2006-saini](https://github.com/aryan2006-saini) |
| LinkedIn | [@aryan8773](https://www.linkedin.com/in/aryan8773) |
| LeetCode | [@aryan8773](https://leetcode.com/u/aryan8773/) |
| GeeksforGeeks | [@aryan8773](https://www.geeksforgeeks.org/user/aryan8773/) |

## What's on it

- **Hero bento**: who I am, live coding stats and a link to my startup.
- **Selected work**: [DocuMind](https://github.com/aryan2006-saini/DocuMind) (RAG assistant) embedded live, plus my other projects with GitHub previews.
- **BaalKavach**: what I'm building as co-founder & tech lead, with a preview of the product site.
- **Live stats**: GitHub (repos, languages, contribution calendar), LeetCode and GeeksforGeeks, fetched on the server and refreshed every five minutes, plus a health check of the DocuMind demo.
- **Interactive resume**: every line of my resume in tabs; pick a skill to see where I used it, or download the PDF.
- **Command palette**: press `Ctrl + K` (or `⌘ + K`) to jump to any section or link.
- **Light and dark themes**, built from one set of colour tokens (`src/app/globals.css`).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · deployed on Netlify (auto-deploys from `main`)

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

On Netlify, add the same variable under **Site configuration → Environment variables**.

## Where things live

| Path | What |
|---|---|
| `src/lib/constants.ts` | Name, links, status, projects, coding-profile fallbacks |
| `src/lib/resume.ts` | The resume content shown in the interactive resume |
| `src/app/api/profiles/route.ts` | Live data: GitHub, LeetCode, GeeksforGeeks, DocuMind health |
| `src/components/` | Page sections (`hero`, `projects`, `startup`, `profiles`, `resume`, `contact`) |
| `public/Aryan_Saini_Resume.pdf` | The downloadable resume |
| `public/previews/` | Screenshots used when a site can't be embedded |

## Contact

Hiring or want to talk? Email **aryansaini8773@gmail.com** or call **+91 7380922566**.
