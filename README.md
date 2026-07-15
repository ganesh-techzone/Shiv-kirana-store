# शिव किराणा स्टोअर | Shiv Kirana Store

A premium, fully responsive website for **Shiv Kirana Store**, Brahmangaon, Maharashtra — built with React 19, Vite, TypeScript, Tailwind CSS, and Framer Motion.

Designed & developed **by Ganesh Gore**.

## ✨ Features

- Marathi / English language toggle (persisted)
- Light / Dark mode (persisted, respects system preference)
- Sticky glassmorphism navbar with live search
- Full-screen animated hero, signature "spice ribbon" marquee, and stamp badge motif
- Product categories with search + filter (no prices shown, by design)
- Gallery with lightbox
- Testimonials carousel (Swiper)
- Contact form that opens a pre-filled WhatsApp chat with the enquiry
- Floating Call + WhatsApp buttons (fully functional `tel:` and `wa.me` redirects)
- Google Maps embed + "Open in Google Maps" button
- SEO: meta tags, Open Graph, Twitter Cards, JSON-LD, `robots.txt`, `sitemap.xml`
- PWA-ready `manifest.json`
- Lazy-loaded images with skeleton loaders
- Scroll reveal animations, accessible focus states, reduced-motion support
- Custom 404 page

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## 📁 Project Structure

```
src/
  assets/          static assets (if any added locally)
  components/      reusable UI building blocks (Navbar, Footer, cards, etc.)
  context/         React context (language, theme)
  data/            content: categories, products, testimonials, gallery, FAQs
  hooks/           custom hooks (scroll reveal, debounce)
  layouts/         page layout wrapper
  pages/           route-level pages
  types/           shared TypeScript types
  utils/           constants, image URLs, helpers
public/            robots.txt, sitemap.xml, manifest.json, favicon
```

## ✏️ Customizing Content

- **Store info / phone / WhatsApp / map link:** edit `src/utils/constants.ts`
- **Categories & products:** edit `src/data/categories.ts` and `src/data/products.ts`
- **Testimonials:** edit `src/data/testimonials.ts`
- **Gallery images:** edit `src/data/gallery.ts`
- **FAQs:** edit `src/data/faqs.ts`
- **Images:** all images are sourced from Unsplash via `src/utils/images.ts`. Swap any URL there to change a photo — if a particular Unsplash photo ID is ever unavailable, just replace it with any other royalty-free image URL.
- **Colors / fonts:** edit the token system in `tailwind.config.js`

## 📲 WhatsApp & Call Buttons

- The floating WhatsApp button and the Contact page both link to `https://wa.me/918806279053?text=...`, which opens WhatsApp (app on mobile, WhatsApp Web on desktop) with a pre-filled message.
- The Call button uses a `tel:+918806279053` link, which triggers the phone dialer on mobile devices.
- To change the number, update `whatsappNumber` and `phoneTel` in `src/utils/constants.ts`.

## 🌐 Deployment

### GitHub Pages
A ready-made GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys automatically on every push to `main`.
1. Push this repo to GitHub.
2. In repo **Settings → Pages**, set **Source** to "GitHub Actions".
3. If deploying to `https://<username>.github.io/<repo-name>/` (project page, not a user/org page), open `vite.config.ts` and change:
   ```ts
   base: "/",
   ```
   to:
   ```ts
   base: "/<repo-name>/",
   ```

### Netlify
Drag-and-drop the `dist/` folder after `npm run build`, or connect the repo — `netlify.toml` is already configured (`npm run build`, publish `dist`).

### Vercel
Import the repo in Vercel — `vercel.json` is already configured for SPA routing. Framework preset: **Vite**.

## 🛠️ Tech Stack

React 19 · Vite · TypeScript · Tailwind CSS · Framer Motion · React Router · Lucide Icons · Swiper.js · React Hook Form · React Helmet Async

---

© 2026 Shiv Kirana Store. Designed & developed by **Ganesh Gore**.
