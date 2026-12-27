# Code-X

A web app that takes students from zero to their first programming job, in
English and Arabic.

## Run it

```bash
npm install
npm run dev            # development server
npm test               # content, quiz and progress tests
npm run build          # production build in dist/
npm run build:preview  # one self-contained HTML file in dist-preview/
```

Every change to `main` is tested and put online by `.github/workflows/site.yml`,
using GitHub Pages: <https://abed-tarek.github.io/Code-X/>.

The production build uses normal addresses such as `/careers/frontend`, so the
host must serve `index.html` for paths it doesn't know.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/data` | Careers, the path-finder quiz, the curriculum, the lessons and their videos |
| `src/html` | The page shown next to the student’s HTML, its pictures, and what a screen reader says about it |
| `src/css` | Measures a page styled by the student: sizes, colors, contrast and rules |
| `src/git` | The practice Git behind the terminal, with its pretend GitHub, and the drawing of the history |
| `src/live` | Runs the student’s JavaScript in a page of its own, with a pretend server and memory, and lets the checks use that page |
| `src/typed` | TypeScript’s own compiler, running in the background, for the lessons about it |
| `src/react` | React and its router, bundled into the practice page for the lessons about React. A second bundle adds Vitest’s expectations and Testing Library, for students who write tests |
| `src/runner` | Runs the student’s JavaScript in a separate worker, so an endless loop can’t freeze the page |
| `src/terminal` | The pretend computer behind the practice terminal and the path exercise |
| `src/i18n` | Interface text in both languages, and plural rules |
| `src/progress` | Progress, XP and streaks, and where they are saved |
| `src/account` | Sign-up, sign-in and the link to Supabase |
| `src/art` | The islands and their buildings, drawn in code |
| `src/pages`, `src/components` | The pages and the parts they share |
| `videos` | The Code-X videos: their scripts, drawings, and the tools that make them |
| `src/styles` | Styles. The color theme is at the top of `base.css` |

## Add a lesson

1. Make sure the lesson has an entry in `src/data/curriculum.ts`.
2. Create `src/data/lessons/<lesson-id>.ts`, using an existing lesson as a model.
3. Give it a YouTube video in each language in `src/data/videos.ts`.
4. If it has a Code-X video, put the files in `public/videos` and list it under
   `originals` in the same file. `videos/` holds the scripts and drawings, and
   the top of `lively.py` (the English voice), `recording.py` (for a voice
   recorded elsewhere) and `render.mjs` says how to make one.

It opens on the map by itself. Every text needs `en` and `ar`; `npm test` checks.

## Accounts

Accounts use [Supabase](https://supabase.com). Without a project URL and key, the
app runs without accounts and saves progress in the browser only.

1. Create a Supabase project.
2. In its SQL editor, run the file in `supabase/migrations`. It creates the
   tables and the rules that let students reach only their own rows.
3. Production builds read `.env.production`, which already points to the Code-X
   project. To use accounts while developing, copy `.env.example` to
   `.env.local` and fill it in. Never use a secret key in either file.
4. Under Authentication > URL Configuration, set the site's address and add
   `<address>/welcome**` to the redirect URLs.
5. For Google, turn on the provider in Supabase, then set
   `VITE_GOOGLE_SIGN_IN=true` in the same file.
6. Before real students join, add your own email service (custom SMTP).
   Supabase's built-in one only writes to members of your team.

The app talks to accounts through `src/account/service.ts`. The preview build
uses a stand-in, `src/account/demo.ts`, that never sends anything.
