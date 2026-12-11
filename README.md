# Jonathan Celis — Software Engineer Portfolio

A responsive Next.js portfolio built with React, TypeScript, and Tailwind CSS. The page uses a black background, grayscale gradients, glass-effect cards, and lightweight CSS animation.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalize the portfolio

Most of the personal content lives in [`src/data/portfolio.ts`](./src/data/portfolio.ts). Update the contact links, skills, experience, projects, and certifications there. Empty project and certification lists intentionally show an honest “add details” state instead of inventing completed work or credentials.

The Email contact card opens a message form and sends submissions to the address in `portfolio.email` through Resend. Create a Resend account, verify a sender domain, then copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. Add the same variables to your hosting provider's environment settings before deploying. Keep the API key private; never commit it.

Hover or focus the combined HTML & CSS or JavaScript skill in “Skills in motion” to reveal its Credly badge. On touch devices, each skill pill links directly to Credly.

The résumé button downloads [`public/resume-template.txt`](./public/resume-template.txt). Replace that template with an accurate résumé; to use a PDF, place it in `public/` and update `resumePath` in `src/data/portfolio.ts`.

The page structure and accessible navigation are in `src/app/page.tsx`, global design and responsive behavior are in `src/app/globals.css`, and browser title/description are in `src/app/layout.tsx`.

## Production build

```bash
npm run lint
npm run build
```
