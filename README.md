# Happy Tails — Veterinary Clinic, Pharmacy & Pet Care Platform

A responsive, multi-page React + TypeScript pet care web application featuring an accessories storefront, licensed pharmacy with URL-synced filters, starter combos, disease and species care guides, cart/checkout with prescription upload, and interactive pet health tools.

## Folder Structure

```
src/
├── assets/images/        # Local generated editorial pet & clinic imagery
├── components/
│   ├── layout/           # Navbar, CartDrawer, Footer, Layout
│   ├── store/            # ProductCard, QuickViewModal
│   └── ui/               # Button, Modal, PetImage, Skeleton/EmptyState/Pagination
├── config/
│   └── brand.ts          # Single config file to rename brand, phones, hours, promo codes
├── context/              # Auth, Cart, Notifications, PetPreference, Toast providers
├── data/                 # Typed mock catalogs, combos, home copy, and health guides
├── features/
│   └── health-tools/     # PetProfilesPanel, VaccinationCalendarPanel, AppointmentsPanel, WeightTrackerPanel
├── lib/                  # Currency, date, and async helpers
├── pages/                # Lazy-loaded route views
├── services/             # Async Promise-based data services backed by localStorage
└── types/                # Shared TypeScript domain interfaces
```

## Design Tokens (`src/index.css`)

- **Primary**: `#6B1F10` (`--color-primary`)
- **Hero Accent Gradient**: `#8A2A14` → `#C8501E` → `#E3A867`
- **Surfaces**: `#FFFFFF` page background, `#EDE8DE` cream surface, `#FBF7F2` card tint
- **Typography**: `Plus Jakarta Sans` & `Manrope` (Google Fonts)
- **Borders & Status**: `#E7DDD3`, success `#2F7D4F`, warning `#C98A1B`, danger `#C23B2E`

## Swapping in Real Backends & Services

1. **Database & Auth (Supabase)**: Replace the async functions in `src/services/catalogService.ts`, `src/services/petHealthService.ts`, and `src/services/authService.ts` with `supabase.from(...).select(...)` and `supabase.auth` calls. All UI components already consume typed `Promise`s.
2. **Payments (Stripe / Local Gateway)**: Replace the demo authorization block in `src/pages/CheckoutPage.tsx` and `src/services/orderService.ts` with a Stripe Checkout Session or Payment Element backed by a server endpoint.
3. **Email & SMS Reminders (Resend / Twilio)**: Hook `petHealthService.addVaccination`, `petHealthService.saveAppointment`, and `petHealthService.saveReminderPreferences` to a scheduled Edge Function / cron job that dispatches emails via Resend and SMS via Twilio.
4. **CMS (Sanity)**: Replace `src/data/guides.ts` fetches inside `getDiseases`, `getDiseaseBySlug`, and `getCatCareGuide` with Sanity GROQ queries.
5. **Real Pet Photography**: Update the `PHOTO_OVERRIDES` map inside `src/components/ui/PetImage.tsx` (or pass `imageSrc` on catalog items) to swap in production photography across the entire app from one place.
