# NET (Next Era Technologies) website

Rebuild of [nexteratechno.com](https://www.nexteratechno.com): a static French-language site for an AI consulting firm based in Rabat.

## Stack

- Next.js 16 (App Router) with `output: "export"`: the build is plain static files in `out/`
- Tailwind CSS v4, Motion 12, Phosphor icons
- Vitest for unit tests

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
npm run lint
npm test
```

## Structure

- `src/content/`: all visible copy as typed constants (`site.ts` home page, `services.ts` the six `/offre/` pages, `legal.ts` the legal pages)
- `src/app/`: routes (`/`, `/offre/[slug]/`, `/[legal]/`, 404)
- `src/components/`: one component per section
- `src/lib/contact.ts`: contact form validation and submission
- `public/img/`: generated imagery (pre-optimised WebP)

## Configuration

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the form endpoint. Without it, the form falls back to opening the visitor's mail client.

## Deployment

Any static host works (Cloudflare Pages: build command `npm run build`, output directory `out`).
