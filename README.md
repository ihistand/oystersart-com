# oystersart.com

Single-page landing for **Oysters Art** — Next.js (App Router) on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- Page: `app/page.tsx` — full-bleed hero (`public/hero.jpg`) + wordmark + tagline.
- Deploy: Vercel project `oystersart-com` (push `master` to deploy).
- DNS: Route 53 zone `oystersart.com` — apex + `www` → Vercel (apex canonical).
