
# JOYMEDRAY LTD — Build Plan

This is a large enterprise marketing/catalog site (not ecommerce). I'll build it in phases so you can review after each one, instead of dumping 60+ pages in a single pass.

## Design system (foundation, built first)

- Palette: Deep Medical Navy `#0B2A4A` (primary), Healthcare Green `#1F8A4C` (secondary), Professional Teal `#0E7C86` (accent), White, Light Grey `#F4F6F8` sections, Dark Slate `#1F2A37` text.
- Typography: Inter Tight (display, tight tracking) + Inter (body) — corporate, not "SaaS startup". No serifs, no display script.
- Layout language modeled on Crown Kenya's rhythm: wide header with top utility bar, search-and-category bar, sticky nav, white floating feature card under hero, grey page background with white content containers, green category cards, partner carousel, "What's New" / Trending product rails, footer.
- Image-driven: every major section anchored by real-feel healthcare infrastructure photography (radiology, ICU, OR, lab, biomedical engineering, hospital corridors). Generated with the premium image tool for quality and consistency — no smiling-doctor stock, no cartoon icons.
- Sticky WhatsApp + Request Quotation CTAs on mobile.

## Phase 1 — Shell + Home (this turn)

1. Tokens in `src/styles.css`, Inter/Inter Tight via `<link>` in `__root.tsx`, root SEO metadata, sitemap.xml + robots.txt.
2. Layout primitives: `TopBar`, `Header` (logo + search + category dropdown + main nav), `Footer`, `StickyMobileCTAs`, `SectionContainer`.
3. Home (`/`) with all requested sections:
   - Full-width hero (hospital/radiology imagery, overlay headline + dual CTA).
   - Floating white feature card: Deliver / Inventory / Pricing / Support / Experience.
   - Core Expertise grid (12 items).
   - Healthcare Solutions cards (12 — Radiology, Lab, OR, ICU, Dialysis, Cardiac, Dental, Ophthalmology, Expansion, Med Gas, Smart Hospital, Biomed).
   - "Why leading institutions choose Joymedray" stats (6 metrics).
   - Manufacturers / Partners carousel strip (text-mark placeholders, original — no real brand logos).
   - What's New / Trending product rail (sample products with image, name, category, Request Price / WhatsApp / Details).
   - Projects preview (3 case studies).
   - CTA band → Request Quotation.
4. Hero + 4 section images generated (premium tier).

## Phase 2 — Inner pages (next turn, after you approve Phase 1)

About, Healthcare Solutions index + 12 solution detail pages, Industries, Projects index + detail, Manufacturers, Biomedical Engineering, Knowledge Center, Contact, Request Quotation form. Per-route SEO (title, description, OG, Twitter, JSON-LD).

## Phase 3 — Products architecture (turn after that)

Hierarchical category tree (Diagnostic Imaging → Cardiology → OR → Lab → ICU → Dialysis → Neonatal → Maternity → Dental → Ophthalmology → Rehab → Furniture → Consumables → CSSD → Medical Gas → Healthcare IT), category landing pages, sample product detail pages (no prices ever — gallery, overview, clinical applications, features, specs, downloads stub, Request Quote / WhatsApp / Schedule Consultation), enterprise search + filter UI scaffold. Product Schema JSON-LD.

## Technical notes

- TanStack Start file-based routes under `src/routes/`. Each leaf route gets its own `head()` with title/description/OG/Twitter/canonical + JSON-LD where relevant.
- Healthcare Organization + LocalBusiness schema on root, Breadcrumb on inner, FAQ on Knowledge Center articles, Product schema on product pages.
- No backend / Lovable Cloud yet — quotation form posts to a server function stub. We can wire real email/CRM in a later phase if you want.
- All product/manufacturer names are original placeholders (e.g. "Joymedray Imaging Partner A") to avoid using real trademarked brand names from the reference site.

If this plan looks right I'll start with Phase 1 immediately. Tell me if you want to drop, reorder, or expand any phase before I begin — e.g. "do all of Phase 1 + 2 in one go" or "skip Knowledge Center", or "use these real partner brand names: …".
