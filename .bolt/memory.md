# Project memory

## Product intent & audience

- **ShetiMitra** — full-stack farmer management platform for Indian (Maharashtra-focused) farmers; college-level full-stack project for demonstration and technical viva.
- Nine modules planned: profile/dashboard, soil & land, crop advisor, calendar/activities, irrigation, fertilizer calculator, crop protection, harvest, market connect, finance, government schemes.
- Strict honesty rules: no fake backend results, no invented prices/rates/scheme details; sample data must be labeled; financial results marked as estimates.

## Brand personality & voice

- Trustworthy, farmer-first, practical; simple natural Marathi alongside English.
- Full i18n system centralized; user language preference to persist in profile.

## Visual design & UX direction

- Brand palette (in theme): forest green #123D2A, primary green #228B52, leaf green #79B95A, cream #F8F7F0, dark text #1E3025.
- Fonts: Noto Sans Devanagari for Marathi rendering.
- Authentic documentary-style photography of Indian farming (Pexels), not illustrations.
- Mobile-first responsive: hamburger nav, large touch targets, readable fonts, accessible contrast.
- Homepage pattern: hero, stats bar, how-it-works, 9-module feature grid, district crop gallery, signup banner.

## Decisions, constraints & rationale

- Stage 1 complete and verified (build + typecheck clean): router, language provider, nav/footer, Home/Features/About/Contact, Login/Register placeholders that explicitly defer accounts to Stage 2.
- Uses react-router built-ins directly; deleted a redundant routing helper.
- Tailwind theme tokens centralize brand colors; fixed `border-forest/8` → `/10` and dotted translation-key typing (`nav.login` style), Marathi record widened to match nested shape.
- Build order fixed in 7 stages (frontend → Supabase/auth → modules → security/deploy).
- Supabase PostgreSQL planned with 10 tables (profiles, farms, crops, farm_crops, crop_plans, crop_activities, expenses, harvest_records, market_records, saved_schemes), UUID PKs, RLS so farmers access only their own records; service-role key never in browser.
- Reusable service layer split by domain (auth, profile, farms, crops, activities, finance, market) with error/loading states.

## Open questions & assumptions

- Project started as an empty template — "existing ShetiMitra design/functionality" to preserve was effectively nothing; confirm if prior work should be restored.
- Two gallery photos (grapes, soybean) show vines/fields not unmistakably Maharashtra; user may want swaps.
- Real-time market price source not yet chosen; prices will be SAMPLE DATA until a verified feed exists.
- No real soil-testing or image-based disease diagnosis model — capability must be implemented before claiming it.