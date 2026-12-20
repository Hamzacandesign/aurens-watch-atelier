# AUREN — luxury watch e-commerce demonstration

AUREN is a **fictional** watch house. This repository is a non-commercial demonstration of
UI/UX design, front-end engineering and e-commerce flows. Nothing is for sale, no payment is
taken and no personal data leaves the browser. Product photography was AI-generated for the concept.

## Features

- Homepage with cinematic opener, interactive "choose a dial" selector, editorial sections,
  craftsmanship accordion, campaign section and a simulated newsletter form
- Catalogue (`/watches`) with search, collection filter and price sort, all held in the URL
- Product pages (`/watches/:slug`) with gallery, variants, quantity, add to bag, wishlist and related watches
- Bag drawer and bag page, wishlist, both persisted in `localStorage`
- Demonstration checkout and order confirmation (clearly labelled, pre-filled with fictional details)
- About / craftsmanship and Contact & FAQ pages (contact form is simulated)

## Stack

React 19 · TypeScript (strict) · Vite · TanStack Start / Router (file-based routes, SSR) ·
Tailwind CSS v4 · shadcn/ui primitives (Radix) · Vitest. No database, auth, payments or paid APIs.

## Run locally

Requires [Bun](https://bun.sh) (a `bun.lock` is committed). npm also works.

```sh
bun install
bun run dev      # http://localhost:8080
bun run test     # unit tests (bag, wishlist, catalogue logic)
bun run lint
bun run build
```

No environment variables are required, so there is no `.env.example`.

## Structure

```
src/
  assets/            *.asset.json pointers to CDN-hosted images
  components/site/   header, footer, bag drawer, product card, shared page pieces
  components/ui/     shadcn/ui primitives
  data/products.ts   collections + product catalogue (single source of truth)
  hooks/use-shop.tsx bag + wishlist context with localStorage persistence
  lib/shop.ts        pure bag / wishlist / catalogue logic (unit tested)
  lib/orders.ts      last simulated order (browser only)
  routes/            one file per page (TanStack file routes)
  styles.css         design tokens (colour, type) and custom utilities
  test/              Vitest tests
```

## Design system

Tokens live in `src/styles.css`: ivory `#F5F1E8`, charcoal `#141414`, bronze `#A18A65`, stone `#777772`
(expressed in oklch). Stone and bronze each have a slightly deeper text variant so small text meets
AA contrast on ivory. Headings use Cormorant Garamond, interface text uses Manrope (Google Fonts).
Corners are square throughout.

## Deployment

The project is configured for Lovable hosting (Cloudflare Workers via `@lovable.dev/vite-tanstack-config`).

**Vercel is not yet configured.** To deploy there, switch the build to TanStack Start's Vercel/Nitro
target in `vite.config.ts` and verify `bun run build` output; this has not been done or tested.

Images are referenced through `/__l5e/assets-v1/...` URLs served by Lovable. For hosting elsewhere,
download the images, place them in `public/` and update the `src` values in `src/data/products.ts`
and the page files that import `*.asset.json`.

## Known limitations

- Checkout, newsletter and contact forms are simulations by design
- No sitemap or canonical URLs yet (no production domain)
- Scroll reveals use CSS scroll-driven animations; browsers without support show content statically
- Not audited with automated accessibility or performance tooling

## Possible next steps

Vercel adapter, self-hosted images and fonts, sitemap + canonical URLs, mobile sticky add-to-bag bar,
end-to-end tests.
