# DHAMANKAR SILVER & SONS
## Luxury 925 Sterling Silver Jewellery — Official Digital Boutique & Atelier

A world-class luxury jewellery web application engineered for **Dhamankar Silver & Sons**, blending high-end editorial aesthetics inspired by international luxury maisons (Cartier, Tanishq, Van Cleef & Arpels, Chaumet) with an original visual identity centered on the official Dhamankar royal swan emblem.

---

## 1. Brand Identity & Design System

- **Official Brand Name**: Dhamankar Silver & Sons
- **Official Insignia**: Royal Swan emblem (transparent, vector-fitted, un-distorted)
- **Palette**:
  - `Primary Royal Navy`: `#082567`
  - `Deep Navy`: `#041638`
  - `Secondary Navy`: `#123A78`
  - `Metallic Silver`: `#C0C0C0`
  - `Light Silver`: `#E7E9ED`
  - `Platinum`: `#F3F4F6`
  - `Pure White`: `#FFFFFF`
  - `Charcoal`: `#252A34`
  - `Muted Grey`: `#777D89`
- **Typography**:
  - Headings: `Cormorant Garamond` (editorial serif)
  - Body: `Plus Jakarta Sans` (refined modern sans-serif)

---

## 2. Technical Architecture

- **Framework**: Next.js (App Router, Server Components & Client Hydration)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom metallic silver sheen and royal navy tokens
- **Icons**: Lucide Icons
- **Database & ORM**: Prisma ORM with SQLite (`dev.db`) for immediate zero-dependency local execution; production-ready for PostgreSQL.
- **Authentication**: JWT token cookies with `bcryptjs` password hashing and role-based access control (`SUPERADMIN`, `ADMIN`).
- **SEO & Social**: OpenGraph tags, JSON-LD Schema structures, dynamic metadata, XML Sitemap (`/sitemap.xml`), and `robots.txt`.

---

## 3. Pages & Features Implemented

1. **Announcement Bar**: Configurable promotional message and direct telephone/WhatsApp concierge.
2. **Sticky Navigation Header**: Responsive navigation, official logo, search modal trigger, wishlist count badge, and mobile drawer.
3. **Cinematic Hero**: Deep royal navy backdrop, high-jewellery photography, editorial typography, and dual CTAs.
4. **Brand Heritage & Swan Identity**: Editorial presentation of the royal swan motif and philosophy.
5. **Featured Collections**: The Royal Swan Collection, Midnight Sapphire, Haute Luminary, and Artisan Filigree.
6. **Curated Product Catalogue (`/jewellery`)**: Real-time filtering by category, collection, price, sorting (featured, price asc/desc, popularity), and quick view.
7. **Product Details Page (`/jewellery/[slug]`)**: High-res multi-angle photography, noble purity badge, metal specifications, silver weight, size options, pre-filled WhatsApp inquiry button, and related creations.
8. **Our Story (`/story`)**: Philosophy of noble 925 silversmithing.
9. **Craftsmanship (`/craftsmanship`)**: Savoir-faire, binocular microscope pavé setting, and dual platinum rhodium plating.
10. **Showroom Boutique (`/store-location`)**: Mumbai flagship showroom details, visiting hours, and appointments.
11. **Contact & Appointments (`/contact`)**: Private concierge booking form with backend database integration.
12. **Wishlist (`/wishlist`)**: Client saved pieces with persistent storage and one-click WhatsApp inquiry.
13. **Instant Search (`/search` & Modal)**: Real-time keyword search across names, metals, and categories.
14. **Legal Pages**: `/privacy-policy` and `/terms-and-conditions`.
15. **Floating WhatsApp Concierge**: Instant conversion channel generating contextual pre-filled messages.

---

## 4. Admin Management Dashboard

Secure administrative suite accessible at `/admin/login`:
- **Default Login**:
  - **Email**: `admin@dhamankarsilver.com`
  - **Password**: `Dhamankar@Admin2026`

### Dashboard Capabilities:
- **Telemetry & Analytics (`/admin`)**: Total active creations, total enquiries, pending follow-ups, salon subscribers, most-viewed products, and recent client activity.
- **Product Management (`/admin/products`)**: Add, edit, delete, update pricing, availability status, silver weight, and image links.
- **Client Inquiries (`/admin/enquiries`)**: Review customer messages, update status (`NEW`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`), record follow-up notes, and open direct WhatsApp chats.
- **Content & Settings (`/admin/settings`)**: Update telephone, WhatsApp number, showroom address, announcement text, hero copy, and SEO meta.

---

## 5. Quick Start Instructions

### Prerequisites
- Node.js v18+ (tested on Node v24.15.0)
- npm v10+

### Setup Commands

```bash
# 1. Install dependencies
npm install

# 2. Synchronize database and run luxury seed script
node ./node_modules/prisma/build/index.js db push
node prisma/seed.js

# 3. Compile production build
node ./node_modules/next/dist/bin/next build

# 4. Start production server
node ./node_modules/next/dist/bin/next start -p 3000
```

Open [http://localhost:3000](http://localhost:3000) to view the digital showroom.
Open [http://localhost:3000/admin](http://localhost:3000/admin) to manage the boutique.

---

## 6. Environment Variables (`.env`)

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="dhamankar_luxury_silver_secret_key_2026_super_secure"
ADMIN_DEFAULT_EMAIL="admin@dhamankarsilver.com"
ADMIN_DEFAULT_PASSWORD="Dhamankar@Admin2026"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```
