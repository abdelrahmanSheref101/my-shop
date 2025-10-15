> Status: Work in progress — not feature-complete yet.

## Overview
A minimal e-commerce prototype built with the Next.js App Router. It showcases category browsing, product details, search, and a basic cart flow using local JSON data.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, Tailwind CSS 4
- **HTTP**: axios
- **Icons**: react-icons
- **Language/Tooling**: TypeScript, ESLint

## Features (current)
- **Home**: Product listing UI
- **Search**: `/search` page and `/api/search` endpoint
- **Categories**: Dynamic route `categories/[category]/[page]`
- **Product details**: `products/[id]` with quantity selector and add-to-cart UI
- **Featured products API**: `/api/products/featured`
- **Local mock data**: `data/products.json`, `data/carts.json`

## Roadmap (WIP)
- Cart persistence via `lib/cartService.ts`
- Reviews UI wiring (`app/products/[id]/ListReviews.tsx`)
- Pagination and category sidebar polish
- Server validations & error states
- Type safety across services (`lib/types.ts`)
- Real backend integration (replace mock JSON)

## Getting Started
```bash
# Install
npm install

# Dev (Turbopack)
npm run dev

# Build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

Open http://localhost:3000 in your browser.

## Project Structure
```text
app/
  api/
    products/featured/route.ts
    search/route.ts
  categories/[category]/[page]/page.tsx
  products/[id]/page.tsx
  components/...
  page.tsx
data/
  products.json
  carts.json
lib/
  productServices.ts
  cartService.ts
```

## Notable Routes
- **Pages**
  - `/` — home
  - `/search` — search page
  - `/categories/[category]/[page]` — category pagination
  - `/products/[id]` — product details
- **APIs**
  - `GET /api/products/featured` — featured products
  - `GET /api/search?q=...` — product search

## Prototype Link
`https://zp1v56uxy8rdx5ypatb0ockcb9tr6a-oci3--5173--96435430.local-credentialless.webcontainer-api.io/products/1`

## Contributing
- Small, focused PRs are welcome.
- Follow the existing ESLint and TypeScript settings.

## License
MIT (subject to change as the project evolves).
