# yramz.site

Personal portfolio of Asher Yram Tetteh-Abotsi — software & cloud engineer, Accra.

Live: https://yramz.site

Plain static site (HTML/CSS/JS, no build step). Everything served lives in `src/`.

| Page | Path |
|---|---|
| Home | `src/index.html` |
| Full-stack track | `src/fullstack.html` |
| Cloud track | `src/cloud.html` |
| CVs | `src/cv.html`, `src/cv-cloud.html` |

## Run locally

```sh
npx serve src
```

## Deploy

Hosted on Vercel (project `asher-yram`). With the project connected to this repo and **Root Directory = `src`**, every push to `main` deploys to production. `src/vercel.json` enables clean URLs (`/cv` instead of `/cv.html`).

The previous 2022 portfolio is still in this repo's git history.
