# Anantrang (अनंतरंग)
### *“From the city of weavers to your home”*

> **A direct-from-source Indian craft marketplace connecting generational artisan clusters directly to buyers with zero middlemen, authentic city origin seals, and an audited 7% platform fee.**

Built with **React 18 + Vite + TypeScript (Strict) + Tailwind CSS + Zustand + TanStack Query + Framer Motion + Lucide + Recharts**.

---

## 🏛️ Vision & Concept

Traditional Indian craft retail markups extract **60% to 75%** between the loom and the urban consumer. Small workshops in historic craft clusters (Panipat, Jaipur, Moradabad, Firozabad, Varanasi, Ludhiana, Kanpur, Saharanpur) are forced to sell to middlemen wholesalers at break-even rates.

**Anantrang** flips this model:
1. **Direct-from-Source:** Artisans list products directly at their workshop floor price.
2. **City Origin Seal:** Every product carries an official origin seal (e.g., *“Made in Panipat”*) certifying geographical authenticity and guild audit.
3. **Transparent 7% Platform Fee:** 
   - **Buyer pays ₹1,050.00**
   - **Anantrang platform fee (7%): ₹73.50** (Covers cloud servers, UPI gateway, and cluster logistics)
   - **Artisan direct payout (93%): ₹976.50** (Settled via direct NEFT to the maker's rural bank account within 48h of dispatch)

---

## 📍 Launch Cluster: Panipat, Haryana

Known globally as the **“City of Weavers”** and India’s premier recycling & shuttle-loom capital with **30,000+ active looms**. Panipat serves as the flagship launch city on Anantrang with **26 certified home textile products** spanning:
- Heavy 400 TC Jacquard Sateen Bedsheets
- Honeycomb Waffle Zero-Twist Bath Towels
- Slub Linen Blackout Curtains
- Textured Chenille Jacquard Sofa Covers
- Thermal Mink & Recycled Shoddy Wool Blankets

Other live craft cities include **Jaipur** (blockprints & jewellery), **Moradabad** (brassware), **Firozabad** (glassware), **Varanasi** (silk sarees), **Ludhiana** (fine woollens), **Kanpur** (leather), and **Saharanpur** (carved woodcraft).

---

## 🎨 Design Philosophy (Apple Standards, Zero AI Slop)

The design system is governed by restraint, typography, whitespace, and purposeful micro-interactions:
- **Design Metaphor:** *"Warp and weft"* (subtle 1px running-stitch dividers `.warp-thread-divider`, fine hairline rules, never wallpaper).
- **Color Palette:**
  - `background`: `#F7F3EA` (warm Indian parchment)
  - `surface`: `#FFFFFF` (elevated white planes)
  - `ink`: `#1C1B19` (high-contrast deep charcoal text)
  - `muted`: `#6B665C` (secondary editorial text)
  - `hairline`: `#E3DCCD` (crisp 1px borders)
  - `accent`: `#26358F` (natural plant-extracted Indigo — single bold brand accent)
  - `highlight`: `#D99A1E` (turmeric gold for appraisal stars and launch seals)
  - `dark`: `#14130F` (editorial charcoal footer)
- **Typography:**
  - Headlines: *Newsreader / Fraunces* (Google Fonts serif, tight tracking)
  - Interface: *Instrument Sans / Geist* (clean, legible humanistic sans)
- **Layout Variety Rule:** Strictly enforced — no two consecutive sections share the same layout pattern. Alternates between cinematic full-bleed heroes, asymmetric bento mosaics, split editorial spotlights, and horizontal craft carousels.
- **Strict Banned List:** Zero neon gradients, zero glassmorphism, zero floating blobs, zero emoji icons in UI (strictly Lucide 1.5px stroke), and zero template cards.

---

## ⚡ Quick Start (1 Command)

### Option A: Double-Click Runner (Windows)
Double-click **`start.bat`** in the project folder.

### Option B: PowerShell
```powershell
cd C:\Users\anany\.gemini\antigravity\scratch\anantrang
$env:Path = "C:\Users\anany\AppData\Local\Programs\node;$env:Path"
npm run dev -- --open
```

### Option C: Production Build
```powershell
npm run build
npm run preview
```

App will run at **`http://localhost:5173`**.

---

## 🧭 University Pitch & Presentation Walkthrough

### 1. Home Page (`/`)
- **Cinematic Hero:** Tagline *“From the city of weavers to your home”*, live trust signals (30,000+ Panipat looms, 7% platform fee, 100% origin seal).
- **Shop by City Mosaic:** Asymmetric cards for all 8 Indian craft clusters with geographical narrative and craft tints.
- **Panipat Launch Flagship Spotlight:** Deep split view of the Royal 400 TC Sateen Bedspread with live price-split bar.
- **Curated Craft Guilds:** 12-discipline category grid.
- **Meet the Makers:** Artisan storytelling featuring Rameshwar Sharma (Shiva Creations, Panipat, 28 years on the loom).
- **The 7% Promise Ledger:** Visual 4-step sequence and audited ₹1,050 order breakdown.

### 2. Launch City Deep Dive (`/city/panipat`)
- Heritage banner, shuttle loom stats, Old Tehsil craft lineage narrative.
- Registered Panipat workshops (Shiva Handloom, Saraswati Loom Craft, Kabir Weaves).
- Live catalog of 26 Panipat home textile items with interactive category filtering and sorting.

### 3. Catalog & Discovery (`/catalog`)
- Full filter sidebar (City, Craft Discipline, Workshop Maker, Max Price, Rating).
- Mobile sliding drawer filter sheet.
- Active filter chips with 1-click removal and "Clear all".
- Real-time search by craft term (e.g. *"jacquard"*, *"waffle"*, *"panipat"*).

### 4. Product Detail (`/product/pan-001`)
- Sticky image gallery with thumbnail selector and hover-zoom.
- Official origin seal badge and maker link.
- Size and Color variant selectors with dynamic price recalculation.
- Quantity counter with stock safety limits.
- Pincode delivery estimator (simulates postal routing from Panipat hub).
- **Maker Workshop Card:** Founder bio, years in business, and guild audit seal.
- Technical craft specifications table.
- Verified customer appraisals.

### 5. Shopping Bag & Persistent Cart (`/cart`)
- Drawer accessible anywhere + full page view.
- Persistent state saved to `localStorage`.
- Free cluster shipping progress indicator (Free above ₹999).
- Promo coupon engine (try `WEAVER10` for 10% off or `PANIPAT` for ₹150 off).
- Live financial ledger showing the exact 93% artisan payout.

### 6. Checkout & Payment Simulation (`/checkout`)
- **Step 1 — Shipping Address:** Pre-filled with demo buyer persona (*Pooja Sharma, New Delhi*) with Zod form validation.
- **Step 2 — Payment Gateway Simulation:**
  - **UPI:** Instant simulated QR code or custom UPI ID.
  - **Credit/Debit Card:** Formatted card number with Luhn check.
  - **Net Banking:** Top Indian PSU and private banks.
  - **Cash on Delivery.**
- **Step 3 — Processing Screen:** 2-second simulated settlement authorization.
- **Step 4 — Order Confirmation:** Real order ID (e.g. `ANTR-ORD-9842`), SpeedPost tracking number, and the **“How Your Money Moves”** monetary split diagram.

### 7. Artisan Portal & Maker Dashboard (`/maker`)
- Logged in as **Rameshwar Sharma (Shiva Handloom Creations, Panipat)**.
- **5 KPI Metrics:** Gross Loom Sales (₹4,48,200), Net Paid to Artisan (₹4,16,826), Anantrang 7% Fee (₹31,374), Total Direct Orders (3,420+), Guild Rating (4.9 ★).
- **Interactive Revenue Chart:** Recharts bar visualization comparing monthly gross sales vs net artisan payouts vs platform fee.
- **Live Workshop Order Ledger:** Orders table with customer city, items, payout, and an interactive **“Ship via SpeedPost”** / **“Mark Delivered”** action.
- **Publish New Item Modal:** Artisans can add new products directly with title, loom technique, GSM/weight, price, specifications, and instant city origin seal attachment.

### 8. One-Click Persona Switcher
- Click the user icon in the top header to toggle between:
  - **Buyer Persona:** Pooja Sharma (New Delhi)
  - **Maker Persona:** Rameshwar Sharma (Shiva Creations, Panipat)

---

## 🛠️ Architecture & Code Quality

```
src/
├── api/             # Typed mock API with simulated network delay (products, cities, makers, orders)
├── components/
│   ├── common/      # ErrorBoundary, SeoHead
│   ├── layout/      # Header, Footer, WarpDivider
│   └── ui/          # Button, Input, Select, Badge, Card, Modal, Drawer, Tabs, Skeleton, Toast, OriginSeal
├── data/            # 84 typed products (26 Panipat launch items), 8 cities, 16 makers, 12 categories
├── features/
│   ├── auth/        # AuthModal with 1-click buyer/maker persona toggle
│   ├── cart/        # CartItemRow, CartDrawer
│   ├── catalog/     # ProductCard, FilterSidebar, ActiveFilters
│   ├── checkout/    # AddressStep, PaymentStep, CommissionExplainer, OrderSuccess
│   ├── maker-dashboard/ # RevenueChart, OrdersTable, AddProductModal
│   └── product/     # ImageGallery, MakerCard, VariantSelector, PincodeChecker, ReviewList
├── hooks/           # useCartStore, useWishlistStore, useAuthStore, usePincode
├── lib/             # commission.ts (pure 7% algorithm), utils.ts, payment/mockProvider.ts
├── pages/           # HomePage, CatalogPage, CityPage, ProductDetailPage, CartPage, CheckoutPage, MakerDashboardPage, StyleGuidePage, NotFoundPage
└── types/           # Strict domain models (Product, Maker, City, Category, Variant, Order, CommissionBreakdown)
```

- **Strict TypeScript:** `noImplicitAny: true`, 0 `@ts-ignore`, 0 compile errors.
- **Unit Testing:** Vitest unit test suite covering the 7% mathematical commission split and shipping thresholds.
- **Living Style Guide:** Visit `/style-guide` to preview all design tokens, typography scale, buttons, badges, seals, and modal primitives.

---

## 📄 License & Presentation Note
Developed for university presentation and investor demonstration. Realistic dummy data with zero live banking credentials required.
#   A n a n t a r a n g  
 