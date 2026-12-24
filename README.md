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

The production build uses normal addresses such as `/careers/frontend`, so the
host must serve `index.html` for paths it doesn't know.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/data` | Careers, the path-finder quiz, the curriculum and the lessons |
| `src/i18n` | Interface text in both languages, and plural rules |
| `src/progress` | Progress, XP and streaks, and where they are saved |
| `src/account` | Sign-up, sign-in and the link to Supabase |
| `src/art` | The islands and their buildings, drawn in code |
| `src/pages`, `src/components` | The pages and the parts they share |
| `src/styles` | Styles. The color theme is at the top of `base.css` |

## Add a lesson

1. Make sure the lesson has an entry in `src/data/curriculum.ts`.
2. Create `src/data/lessons/<lesson-id>.ts`, using an existing lesson as a model.

It opens on the map by itself. Every text needs `en` and `ar`; `npm test` checks.

## Accounts

Accounts use [Supabase](https://supabase.com). Without the settings below, the
app runs without accounts and saves progress in the browser only.

1. Create a Supabase project.
2. In its SQL editor, run the file in `supabase/migrations`. It creates the
   tables and the rules that let students reach only their own rows.
3. Copy `.env.example` to `.env.local` and add the project URL and the
   publishable key. Never use a secret key.
4. Under Authentication > URL Configuration, set the site's address and add
   `<address>/welcome**` to the redirect URLs.
5. For Google, turn on the provider in Supabase, then set
   `VITE_GOOGLE_SIGN_IN=true`.
6. Before real students join, add your own email service (custom SMTP).
   Supabase's built-in one only writes to members of your team.

The app talks to accounts through `src/account/service.ts`. The preview build
uses a stand-in, `src/account/demo.ts`, that never sends anything.
