# M. Anus Ahmed — Portfolio

Single-page portfolio built with Next.js. Dark navy theme by default with a light mode toggle, and an English / Urdu language switch (Urdu renders right-to-left in Noto Nastaliq Urdu).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit content

All text (English and Urdu) lives in `lib/content.ts`. Change it there; the layout updates automatically.

## Resume button

Put your final resume PDF at `public/resume.pdf`. Every "Download Resume" button already points to it.

## Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com, click **Add New → Project**, import the repo, and press **Deploy**. No settings need changing.
