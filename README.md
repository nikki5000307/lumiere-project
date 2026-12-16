# Lumière Candles — unified site

Four Google Stitch exports merged into one Next.js app, plus a small Express + MongoDB API.

```
frontend/   Next.js 14 (App Router) · TypeScript · Tailwind 3
backend/    Express · Mongoose · JWT · zod
```

## Run it

```bash
# 1. API (needs a MongoDB URI)
cd backend && cp .env.example .env     # fill in MONGODB_URI and JWT_SECRET (32+ chars)
npm install && npm run dev             # http://localhost:5000
npm run seed:admin                     # optional: creates the admin login (ADMIN_EMAIL / ADMIN_PASSWORD in .env)
npm test                               # route tests, no database required

# 2. Frontend
cd frontend && cp .env.example .env.local
npm install && npm run dev             # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

## Route map

| Stitch file | Route |
|---|---|
| `Home.html` | `/` |
| `homemade_collection.html` | `/collection` |
| `how_it_is_made.html` | `/how-its-made` |
| `our_story.html` | `/story` |

Navbar, ticker and footer live once in `app/layout.tsx`. Nav items come from `components/layout/nav-links.ts`.

## Layout

- `components/sections/<page>/` — static page sections converted from the Stitch markup (class names untouched).
- `components/home|collection|how-its-made|story/` — interactive client components (vibe meter, lab customizer, FAQ, newsletter, collection filter, scent accordion, DIY calculator, purity badge).
- `components/ui/Icon.tsx` replaces ~300 repeated Material Symbols spans; `components/ui/Toast.tsx` replaces `alert()`.
- `lib/api/` — all HTTP calls (`client.ts` + one file per resource). `lib/candle-calculator.ts` holds the DIY formula.
- `tailwind.config.ts` — design tokens copied from the Stitch config (identical on all four pages). `DESIGN.md` is the written spec.

## API

| Endpoint | Auth | Used by |
|---|---|---|
| `POST /api/newsletter` | public | "Join the Glow Club" form |
| `POST /api/custom-orders` | public | "Pour My Custom Candle" button |
| `POST /api/auth/login`, `GET /api/auth/me` | — / admin | admin access |
| `GET /api/newsletter`, `GET /api/custom-orders` | admin JWT | reading submissions |

## Known limitations

- **Images are still hot-linked** from `lh3.googleusercontent.com` (Stitch URLs). These can expire; download them into `frontend/public/images/` and update the `src` values before launch.
- **No login/cart/checkout pages exist in the designs**, so none were invented. Admin endpoints exist but have no UI; "Snag This Cutie" shows a confirmation toast only (the site sends shoppers to Amazon/Meesho/Flipkart, and those links are still `#` placeholders).
- Custom orders store only the chosen options — the design has no field for contact details, so add one before fulfilling real orders.
