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
| `src/art` | The islands and their buildings, drawn in code |
| `src/pages`, `src/components` | The pages and the parts they share |
| `src/styles` | Styles. The color theme is at the top of `base.css` |

## Add a lesson

1. Make sure the lesson has an entry in `src/data/curriculum.ts`.
2. Create `src/data/lessons/<lesson-id>.ts`, using an existing lesson as a model.

It opens on the map by itself. Every text needs `en` and `ar`; `npm test` checks.

## Accounts

Progress is saved in the browser for now, through the `ProgressStore` interface
in `src/progress/store.ts`. An account-based store can replace it without
changing any page.
