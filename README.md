# OTSUKI — Footwear E-commerce Starter

A Next.js 15 + TypeScript storefront starter with an interactive Three.js hero, category browsing, product detail routes, PostgreSQL/Prisma data model, and a product API.

## Requirements
- Node.js 20.9+
- PostgreSQL 14+
- npm

## Run locally
1. Extract the project and open the `otsuki` folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a PostgreSQL database named `otsuki`.
4. Copy `.env.example` to `.env` and set `DATABASE_URL`.
5. Generate Prisma client and create tables:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run db:seed
   ```
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open http://localhost:3000

## What's included
- Responsive OTSUKI landing page and a 15-style catalogue across sneakers, running, formal, boots, sandals, heels/flats and kids
- Editorial hero with original OTSUKI product artwork
- Product detail pages and category navigation
- Size selection, a browser-persisted shopping bag, quantity controls and live subtotal
- PostgreSQL Prisma schema for users, categories, products, sizes/stock, carts and orders
- Seed data and `GET /api/products` endpoint
- Original OTSUKI SVG shoe illustrations plus credited Unsplash reference photos for the concept layout. The preview banner identifies them as reference imagery, not OTSUKI products. The catalogue also has a local demo fallback so the storefront has products before PostgreSQL is configured.

## Important production work still required
The storefront browsing and bag flows work locally. Online checkout is not enabled. Before accepting real orders:
- Implement authentication and secure password hashing/session handling.
- Move carts from browser storage to authenticated server-side customer accounts.
- Implement server-side order creation and stock reservation.
- Integrate Razorpay using server-side order creation and signature verification; never trust client totals.
- Add admin role authorization and protected product/order management.
- Add Cloudinary upload validation, rate limiting, input validation, logging, email notifications, privacy/terms pages and tests.
- Replace the stylised procedural 3D hero with a properly licensed GLB sneaker model. Product images are temporary original SVG illustrations.
- Configure production database, secrets, backups, monitoring and deployment.

## Brand
OTSUKI — STEP INTO YOUR IDENTITY.
Visual direction: energetic sports editorial + experimental WebGL; charcoal, metallic neutrals and neon lime.
