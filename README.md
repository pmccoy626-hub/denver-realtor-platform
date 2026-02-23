# Realtor SEO Foundation (Phase 1)

Phase 1 foundation for a Realtor content platform using Next.js App Router and TypeScript.

## What this includes

- SEO-first route structure for:
  - `/`
  - `/blog`
  - `/blog/[slug]`
  - `/denver`
  - `/denver/[neighborhood]`
  - `/market-updates`
  - `/market-updates/[year]/[month]`
- Mock content layer with abstraction functions in `src/lib/content`
- Per-page metadata + canonical URLs + OpenGraph
- JSON-LD structured data for blog posts and neighborhood pages
- `sitemap.ts` and `robots.ts`
- Static generation for dynamic routes with `generateStaticParams`

## Local development

1. Install dependencies:
   - `npm install`
2. Run dev server:
   - `npm run dev`
3. Run lint:
   - `npm run lint`
4. Build for production:
   - `npm run build`

## AWS Amplify deployment (high-level)

1. Connect this repository in AWS Amplify Hosting.
2. Use default Next.js build settings (Amplify auto-detects Next.js):
   - Install: `npm ci` (or `npm install`)
   - Build: `npm run build`
3. No secrets are required for Phase 1 build.

## Phase 2 CMS integration boundary

Replace internals of the content access layer without changing route components:

- `src/lib/content/posts.ts`
- `src/lib/content/neighborhoods.ts`
- `src/lib/content/marketUpdates.ts`

These functions are the swap point for future CMS API calls:

- `getAllPosts()`
- `getPostBySlug(slug)`
- `getAllNeighborhoods()`
- `getNeighborhoodBySlug(slug)`
- `getMarketUpdate(year, month)`
