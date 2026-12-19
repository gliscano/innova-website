# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint (flat config: eslint.config.mjs)
```

No test suite is configured.

`next lint` was removed in Next 16, so `lint` invokes `eslint` directly against `eslint.config.mjs`
(flat config). There is no `.eslintrc.json` — adding one back does nothing under ESLint 9.
`eslint-config-next` 16 ships flat config natively, so no `FlatCompat` shim is needed.

## Architecture

**Next.js 16 App Router** e-commerce/showcase site for Innova, a photography backdrops company (Spanish-language, Argentina market).

### Key directories

- `app/` — All application code (App Router convention)
  - `page.tsx` / `layout.tsx` — Root home page and layout (GA + Facebook Pixel live here)
  - `components/` — Reusable React components, organized into subdirectories by feature (`gallery/`, `hero/`, `inspiracion/`, `SizePickerHomeSection/`, `icons/`)
  - `data/` — Static data files (catalog, prices, etc.)
  - `hooks/` — Custom hooks: `useGalleryImages`, `useGalleryModal`, `useInspirationFeed`, `useProductSearch`
  - `types/` — Shared TypeScript types
  - `utils/` — Utility functions (`tracking.ts` is the single entry point for every GA4/Meta Pixel
    event — do not call `window.gtag` / `window.fbq` inline from components)
  - `lib/` — Server-side data access (`cloudinaryFolders`, `cloudinaryImages`, `siteUrl`,
    `empretiendaProducts`), all cached with `unstable_cache`. Exception: `googleSheets` / `orders`
    (order sheet, read with `no-store` because the sheet is edited by hand)
  - `api/cloudinary/search/` — API route that proxies Cloudinary search; it delegates to
    `lib/cloudinaryImages` so the server components and the route share one implementation
- `apps-script/` — Google Apps Script pasted into the orders spreadsheet (not part of the Next build)
- `docs/` — Operational guides (`pedidos-google-sheets.md`: order flow + setup)
- `public/` — Static assets (animations, icons, images, SVGs)

### Routes

| Path | Description |
|------|-------------|
| `/` | Home page |
| `/design-catalog` | Catalog listing |
| `/design-catalog/[id]` | Dynamic product detail |
| `/navidad` | Christmas section |
| `/prices` | Pricing page |
| `/preguntas-frecuentes` | FAQ |
| `/terminos-y-condiciones` | Terms & conditions |
| `/pedido/[clave]` | Private per-customer order form (noindex). Reads the order from Google Sheets |

### "Mi pedido" (catalog cart)

`app/context/CartContext.tsx` is the customer-side draft: several designs × several sizes, saved in
`localStorage` (`innova-cart-v1`) and sent as **one** WhatsApp message (`buildCartMessage`: per line Diseño (category + Cloudinary
`display_name` as "Cód", which sellers type into the `Items` "Modelo" column), Producto, Medida ·
Cantidad, Precio, Ver imagen; then "Total: N productos · $X"). It is *not* connected to
Sheets — the seller creates the real order from that message. Named Cart (not Order) on purpose:
`OrderItem` / `orders.ts` are the sheet's order. Sending empties the cart (8 s "Deshacer").
UI: `GalleryModal` ("Agregar a Mi pedido", WhatsApp direct as secondary), `components/cart/CartBar` +
`CartDrawer` (mounted in `layout.tsx`). `WhatsAppFloat` only shows with an empty cart and sends a
per-page message; cart UI and the float are hidden on `/pedido/<clave>`.
`SelectedSize.productName` carries the product as named in the sheet's Precios tab; every selector
builds it with `selectedSizeFromFamily()` (`data/pricesData.ts`, from `FAMILIES`). The catalog's
`SizeSelectorCompact` (banner + modal) offers all five types as chips — Fondo HD (default), Neón,
Híbrido, Piso Neoprene, Fundas; only fabric backdrops accept "Otra medida". In the modal the
selector is not shown while browsing: "Agregar a Mi pedido" is always enabled and, with no size
chosen yet, opens an in-modal sheet; the sheet uses the selector in preview mode (`onChange`) so
trying sizes never adds anything — only its explicit "Agregar a Mi pedido" button does. Once a size
is chosen each design is one tap; if the design is already in the cart in that size the button
becomes a `− N +` stepper (the common case is the same design several times in one size; other
sizes go through "cambiar"). The modal and the page share
`CartSummaryButton`. Swiping the image changes design. Funnel events:
`add_to_cart`/AddToCart → `begin_checkout`/InitiateCheckout → `order_data_submitted`/AddPaymentInfo.

### Orders (Google Sheets)

Sellers create orders from `apps-script/` (Apps Script bound to the orders spreadsheet; the same
`PanelPedido.html` runs as a dialog from the "Innova" menu and as a domain-restricted web app via
`doGet` for phones). An order is one row in `Pedidos` + one row per product in `Items`, status
`Esperando datos`, a random 32-hex `Clave` (older 16-hex keys still resolve), and a `Vendedora`. The
panel loads every client once (`listarClientes`, via `datosIniciales`) and searches by name or phone
in the browser; picking one sends its `idCliente`, which `crearPedido` stamps as the order's
`ID cliente`. Without a pick, a phone that already bought (`normalizarTelefono`, must match
`normalizePhone`) is matched the same way. Server functions called by the panel must not return
`Date` objects (`google.script.run` turns the whole response into `null`). Every change under
`apps-script/` bumps `VERSION` (`Pedidos.gs`) and `VERSION_PANEL` (`PanelPedido.html`) to the same
semver (MAJOR = sheet columns/tabs change, user must run `configurarPlanilla`; MINOR = new panel/menu
feature; PATCH = fixes/copy): the panel shows it and warns on a mismatch,
and it is how the user checks what is pasted in Apps Script — tell them the version to expect. The customer opens `/pedido/<clave>`,
fills personal data and picks a logistics option (`LOGISTICS`; only `ADDRESS_LOGISTICS` ask for an
address). The server action writes only the customer columns, flips status to `Esperando pago`,
upserts `Clientes` and `Envíos` **by the order's `ID cliente`** (a UUID created on first save, never
by the phone typed in the form), then shows transfer details (`TRANSFER_*` env). An order with an
`ID cliente` is prefilled from those tabs, but the saved DNI and mail never reach the browser (only
a masked hint; left blank, the action keeps the stored values). Item prices never reach the customer
(only total / seña / resta).

Payments are confirmed by hand: the seller types what hit the bank into `Cobrado`; the script's
`onEdit` recomputes `Resta` and moves `Esperando pago` → `Seña recibida` / `Pagado`.

The `Clave` is a bearer credential: `/pedido` sends GA a redacted `page_location`, skips the Meta
Pixel entirely (it always posts the full URL), and uses `referrer: 'no-referrer'`.

Columns are resolved **by header name** (row 1) on both sides, so they can be reordered in the sheet;
names are the contract between `lib/orderSchema.ts` and `Pedidos.gs`. The site authenticates with a
service account (`GOOGLE_SA_*`, `GOOGLE_SHEET_ID`) via a hand-rolled JWT in `lib/googleSheets.ts` —
no `googleapis` dependency. `ORDERS_MOCK=1` in dev serves sample orders (`/pedido/00000000000000a1`…`a4`).

### Image management

All product images are hosted on Cloudinary (cloud name: `innova54`). The `next.config.ts` whitelists `res.cloudinary.com/innova54/*` for Next.js Image optimization. The `/api/cloudinary/search` route is used by hooks to fetch image collections. Use `next-cloudinary` components or the API route — avoid direct Cloudinary SDK calls from client components.

### Styling conventions

- Tailwind CSS with a custom design system defined in `tailwind.config.ts`
- Custom brand colors: `rose-gold` (light/default/dark) and `yellow-gold` palettes
- HSL-based semantic tokens: `background`, `foreground`, `primary`, `secondary`, `accent`, etc.
- Custom font utility classes for Copperplate variants (defined in `fonts.css`)
- Path alias `@/*` maps to the repo root (e.g., `@/app/components/...`)

### Tech stack summary

- **Framework**: Next.js 16, React 19, TypeScript 6 (strict mode) — Node 24 LTS (`.nvmrc`), `engines` >=22.12 <25 (an open range makes Vercel build on the newest Node major, ignoring the
  project's 24.x setting — Node 26 broke the `next/font/google` build)
- **Pinned majors**: ESLint stays on 9 (eslint-plugin-react/import/jsx-a11y don't support 10), TypeScript
  on 6.0.x (typescript-eslint requires <6.1; TS 7 not supported), Tailwind on 3 (v4 is a config rewrite)
- **Styling**: Tailwind CSS 3 + tailwindcss-animate
- **Animations**: Framer Motion, Lottie Web
- **Images**: Cloudinary + next-cloudinary
- **Icons**: lucide-react + custom SVG icons in `app/components/icons/`
- **Analytics**: Google Analytics + Facebook Pixel — both injected in `app/layout.tsx`, events
  emitted through `app/utils/tracking.ts`
- **Linting**: ESLint 9 flat config + `eslint-config-next` 16

### SEO conventions

- `app/lib/siteUrl.ts` holds the only canonical host (`https://innova54.com` — the apex; `www` has
  no TLS certificate). Build every absolute URL with `absoluteUrl()` / `catalogUrl()`; never
  hardcode the host in a route's metadata.
- `app/layout.tsx` owns the `| Innova` title template. A route's `generateMetadata` returns the
  bare title, or it gets the suffix twice.
- `app/sitemap.ts` and `app/robots.ts` are generated; the sitemap reuses `getCachedFolders()` so it
  costs no extra Cloudinary calls.
- Structured data lives in `app/components/JsonLd.tsx` (Organization, WebSite, FAQPage,
  BreadcrumbList, ItemList, Product/Offer).
- `/design-catalog/[id]` is prerendered via `generateStaticParams()` and seeds the first page of
  gallery images server-side, so the designs are in the served HTML.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
