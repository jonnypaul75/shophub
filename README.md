# ShopHub Shopping PWA

A responsive React + Vite shopping PWA prototype based on the supplied ShopHub screen references.

## Run locally

Requirements: Node.js 20.19+ (or a current Node.js LTS release) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production build generates the service worker and web app manifest through `vite-plugin-pwa`. HTTPS or localhost is required for service workers and PWA installation.

## GitHub Pages deployment

Pushing to `main` runs the GitHub Actions workflow and publishes the production build to GitHub Pages. For this repository, the site is published at `https://jonnypaul75.github.io/shophub/`. The Vite base path and client-side route fallback are configured for the repository URL.

## Included screens and flows

- Customer home, categories, shops, shop storefront, product listing and product detail
- Search, category filters, wishlist, quantity controls and multi-shop cart
- Three-step checkout, delivery address, payment selection and order confirmation
- Order tracking timeline and customer account pages
- Product social gallery with Instagram / YouTube-style modal previews
- Social link management screen
- Shop Owner Portal with overview, product entry, incoming-order UI and social-link UI
- Responsive mobile bottom navigation and PWA install prompt

## Demo data and integration notes

This is a front-end prototype with local in-memory sample data. Cart, wishlist and seller-added products work during the current browser session, but are not persisted to a database. The sample social URLs and preview cards are placeholders; the modal demonstrates the customer experience but does not embed or authenticate with Instagram or YouTube. Payment selection, order status, seller notifications, inventory, delivery assignment and branded fulfilment require backend/API integration. Connect these UI actions to your production API, payment gateway and social-platform embed/OAuth flows before launch.

Product photos are loaded from Unsplash URLs and require an internet connection. Replace these with your own CDN or product image storage in production.
