# Blue Heaven — Hair Accessories Storefront

A responsive, static eCommerce storefront for **Blue Heaven**, built with React, TypeScript, Vite, Tailwind CSS, and React Router (`HashRouter`). Shopping bag and wishlist items persist in the browser using `localStorage`, and checkout prepares a pre-filled WhatsApp order message without collecting any card or bank details.

## Features

- **Home**: Hero banner, Shop by Category (6 categories), Bestsellers, New Arrivals, and Brand Promise.
- **Shop**: Category filtering (`Clips`, `Claw Clips`, `Scrunchies`, `Headbands`, `Hair Ties`, `Bridal Accessories`), search, price range filter, and sorting.
- **Product Page**: Image gallery with thumbnails, INR pricing, description, colour swatches, quantity stepper, Add to Bag, Wishlist toggle, WhatsApp inquiry link, and related products.
- **Cart & Wishlist**: Persisted in `localStorage` with a slide-over bag drawer and dedicated full pages.
- **WhatsApp Checkout**: Collects name, phone number, delivery address, and optional note, displays the order summary, and opens a pre-filled WhatsApp message (with copy-to-clipboard fallback).
- **Information Pages**: About, Contact, FAQ, Shipping & Returns, and Privacy Policy.

## Run Locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

To build and preview the production output locally:

```bash
npm run build
npm run preview
```

## Customize Store Details & Contact Links

Open **`src/config.ts`** to update:

- `whatsappNumber` — your business WhatsApp number in international digits (no `+` or spaces, e.g. `919876543210`).
- `displayPhone` — formatted phone number shown in the footer and contact page.
- `email`, `location`, and `supportHours`.
- `freeShippingThreshold` and `flatShippingFee` (in INR).
- `social` — Instagram, Pinterest, and Facebook URLs.

## Edit Products & Replace Images

All 12 sample products and 6 categories live in a single file: **`src/data/products.ts`**.

1. Place your real product photos inside `src/assets/images/`.
2. Import them at the top of `src/data/products.ts` (or use direct HTTPS image URLs).
3. Update names, `slug` values, prices (in INR), descriptions, materials, `colors` swatches, `isBestseller`, `isNew`, and `inStock` flags.

Because images are imported as ES modules and `vite.config.ts` uses `base: './'`, all bundled assets resolve cleanly on static hosts.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial Blue Heaven storefront"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Deploy to GitHub Pages

A ready-to-use GitHub Actions workflow is included at **`.github/workflows/deploy.yml`**.

> **Why GitHub Pages shows a blank white page if set to "Deploy from a branch":** Vite apps must be compiled into the `dist/` folder before serving. If GitHub Pages serves the raw repository root instead of `dist/`, the browser tries to load `/src/main.tsx` directly and shows a blank page.

To deploy properly:

1. Push your code (including `.github/workflows/deploy.yml`) to the `main` branch on GitHub.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (not "Deploy from a branch").
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to turn green.
5. Visit the published URL shown under **Settings → Pages**.

## Deploy to Cloudflare Pages or Netlify

This app is a static front end using `HashRouter`, so deep links work out of the box with no server configuration.

### Cloudflare Pages
1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository.
3. Configure the build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Netlify
1. In Netlify, choose **Add new site → Import an existing project** and connect your GitHub repository.
2. Configure the build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Click **Deploy site**.

## License

For store customization and deployment by the project owner.
