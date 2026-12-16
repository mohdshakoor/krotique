# Chrokshette by Rasha — Next.js starter

A responsive, pink-toned handmade crochet accessories storefront. It uses **no database**.

## Run locally
1. Install Node.js (Node 20 LTS is recommended).
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Visit http://localhost:3000

## Make it yours — edit only these places first
- `data/store.ts`: brand name, byline, announcement, currency, WhatsApp number, Instagram and email.
- `data/store.ts` → `PRODUCTS`: product names, prices, descriptions, category, tag and image URL.
- `app/globals.css`: all colours are at the top in `:root` (`--pink`, `--rose`, `--cream`, etc.). Change these to restyle the whole site.
- `app/page.tsx`: page section wording and layout.

## Features included
- Home, Shop, Our story, Love notes and Cart sections
- Responsive mobile navigation and layouts
- Animated hero, marquee, product reveal and modal/drawer transitions
- Product categories / filters
- Like buttons
- Product details modal and customer comments
- Add to cart, quantity controls and remove item
- Cart, subtotal and WhatsApp order handoff
- Likes, cart and comments saved in browser `localStorage` (no database)

## Important demo-store notes
- Product photos are demo image URLs. Replace `image` values in `data/store.ts` with your own photo URLs.
- The WhatsApp checkout opens a pre-filled message. Replace `STORE.whatsapp` with your real WhatsApp link/number.
- Comments, likes and cart are saved only in the visitor's browser. They are not shared between customers. To make public/shared reviews, inventory or online payments, you would later need a backend/database or a commerce service.
- This starter does not process card/UPI payments; checkout is a WhatsApp order request.
- Google Fonts and demo photos load from the internet.
