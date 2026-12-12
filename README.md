# WingVault

WingVault is a React and Vite storefront for collectible aircraft models and accessories.

## Run locally

```powershell
npm install
npm run dev
```

Quality checks:

```powershell
npm run lint
npm run build
```

## Admin preview

Open `/admin` to access the login-only admin preview. To configure local preview credentials, copy `.env.example` to `.env.local` and set the email, a unique salt, and the SHA-256 verifier for `salt:password`. Restart the Vite server after changing the local environment file.

The production build includes a `404.html` SPA fallback so static hosts such as GitHub Pages can load direct links like `/admin`. Deploy the contents of `dist` after running `npm run build`.

This admin and its catalog, orders, and inventory are frontend-only and stored in the current browser. `VITE_` values are included in browser code, so this login is not secure. Do not use it to protect production data or accept live orders until a backend provides authentication, authorization, and shared persistence.

## Store behavior

- Aircraft have independently configurable prices and stock for each available size.
- Stock is reduced only when an admin preview order's delivery-fee payment is confirmed.
- Checkout orders receive a unique WingVault ID, shown on the receipt and included in the WhatsApp message.
- Products, stock, and orders are currently local to the browser; they do not sync between devices.
