# Paradise Nursery Shopping Application

A simple, fast plant shopping experience built with React, Redux Toolkit, and Vite. Browse plants, filter by category, add to cart, and manage quantities — all with a clean, responsive UI.

## Features
- Landing page with a hero section and CTA
- Product listing with category filter and search-ready structure
- Shopping cart with add/increment/decrement/remove and clear cart
- Header with navigation and live cart count
- Responsive styles using modern CSS

## Tech Stack
- React + Vite
- Redux Toolkit + React Redux
- React Router

## Getting Started
1. Install dependencies:
   - `npm install`
2. Start the dev server:
   - `npm run dev`
3. Open in the browser:
   - `http://localhost:5173/` (or the port Vite prints if in use)

## Project Structure
- `src/store/` – Redux store and cart slice
- `src/pages/` – `Landing`, `Products`, `Cart`
- `src/components/` – `Header`
- `src/data/products.js` – Product catalog and categories
- `src/App.jsx` – App routes and layout
- `src/App.css` – App-level styles

## Cart Behavior
- Add a product: adds new or increments existing
- Increment/Decrement: adjusts quantity; removes when quantity hits 0
- Remove item: deletes item from cart
- Clear cart: empties all items

## Notes
- Remote images use Unsplash URLs; replace with local assets if deploying behind strict CSP/ORB rules.
- Styling is intentionally minimal and can be extended with a design system.

## Deploy
You can deploy this app to any static hosting that supports Vite builds.

1. Build: `npm run build`
2. Preview: `npm run preview`
3. Host the contents of `dist/` on your provider (e.g., Netlify, Vercel, GitHub Pages).
