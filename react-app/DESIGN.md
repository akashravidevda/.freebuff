# Design System: Sunkiran Dimex (3-Page Web Application)

## 1. Visual Theme & Atmosphere
- **Mood:** Editorial growth studio — warm, architectural, tactile, and high-trust. Balances grounded Indian SMB/enterprise credibility with crisp modern typography and structured dark-roast contrast bands.
- **Density:** 4 / 10 (Art-gallery airy on hero & story sections; balanced 4–5 / 10 on service cards, curriculum, and registration forms).
- **Variance:** 8 / 10 (Asymmetric hero splits, inline headline visual punctuation, curved ribbon metrics band, diagonal-clipped case study panel, and asymmetric bento grids).
- **Motion:** 6 / 10 (Smooth scroll-linked reveals, snappy carousel snap transitions, and tactile button state shifts; full `prefers-reduced-motion` support).

---

## 2. Color Palette & Roles

### Shared Core Palette
- **Warm Alabaster (`#FBF4ED`)** — Primary canvas background on Home.
- **Cream Card (`#FFFAF5`)** — Elevated card surface, header controls, and light button fill.
- **Header Warm Ivory (`#FFF6E9`)** — Sticky top navigation bar surface.
- **Espresso Ink (`#29160E`)** — Primary display headings and high-emphasis text (never pure `#000000`).
- **Roasted Body (`#251F1C`)** — Primary body copy.
- **Muted Umber (`#665448`)** — Secondary captions, metadata, and helper copy.
- **Sandstone Border (`#EADBD0`)** — 1px structural hairline dividers and card borders.
- **Terracotta Rust (`#B93406`)** — Single primary accent (saturation < 80%) for primary CTAs, active indicators, and checklist markers (`#922702` hover).
- **Display Orange (`#C53A08`)** — Italicized editorial emphasis words in display headings.
- **Warm Amber (`#FFCA62`)** — Highlight icons on dark surfaces, focus rings on dark panels, and ruled accents.
- **Dark Roast (`#24140E` / `#261711` / `#291910`)** — High-contrast dark panels (results ribbon, partner banner, case study, commitment panel, countdown, and footer).
- **Footer Warm Cream (`#FFF3E6`) & Footer Accent (`#FFC47C`)** — Dark-surface text and link hover accents.

### Page-Specific Tonal Shifts
- **About Us (`/about`)**: Paper shifts to **Warm Parchment (`#FBF1E2`)**, ruled accents use `#ED9F2E → #FFCB60`, service cards use `#FAECD7` (`#EBD7BD` border), eyebrow badges use `#FFF0D6` with `#DBA24E` border and `#6F2913` text.
- **Our Workshop (`/workshop`)**: Paper shifts to **Soft Wheat (`#FCF1E1`)**, countdown uses `linear-gradient(100deg, #422517, #281A11)` with `#D6842F` border, lesson cards & registration form use `#FFF5E6` (`#ECD7BD` border), audience strip uses `#FAE7CB`, inputs use `#FFFAF2` with `#C7A98D` border.

---

## 3. Typography Rules
- **Display & UI:** `Outfit` (weights `500`, `600`, `700`, `800`) — Tight tracking (`-0.052em` to `-0.075em` on hero headlines), balanced wrapping.
- **Editorial Accent:** `Instrument Serif` (italic) — Used sparingly on key emphasis words (`Customers.`, `Scale.`, `Dimex.`, `growth.`, `60 Days.`).
- **Monospace / Tabular:** `JetBrains Mono` — Used for metric counters (`250+`, `100+`, `3.5×`, `90%`, `6+ years`, `1,000+`), process indices (`01`–`05`), countdown digits, and eyebrow tags.
- **Scale (`clamp()` fluid scaling):**
  - Home Hero H1: `clamp(58px, 6.75vw, 102px)` (mobile: `clamp(43px, 10.3vw, 75px)`), line-height `0.97`
  - Subpage Hero H1: `clamp(3.25rem, 1.3rem + 5.8vw, 7.1rem)`, line-height `0.9`
  - Ruled Section H2: `clamp(37px, 5.1vw, 74px)`, line-height `1.05`
  - Card H3: `clamp(25px, 2.85vw, 40px)`
  - Lead Copy: `clamp(17px, 2vw, 25px)`
  - Body Copy: `16px` (`1rem`), line-height `1.45`–`1.6`, max `56ch`–`60ch`
- **Banned Fonts:** `Inter`, `Georgia`, `Times New Roman`, `Garamond`.

---

## 4. Component Stylings
- **Buttons (Pill-Shaped, `border-radius: 999px`, `min-height: 47px`):**
  - **Primary:** `#B93406` fill, `#FFFFFF` text, subtle top inset highlight (`#FFDBB952`), hover `#922702`, tactile active push. Zero neon outer glow.
  - **Outline:** `#FFFAF5CC` fill, `1px solid #B78A70` border, `#29160E` text, hover `#FFF0E0` with `#B93406` border.
  - **Light (on Dark):** `#FFF8F0` fill, `#29160E` text, `#B93406` trailing icon, hover `#FFE2BF`.
  - **Outline on Dark:** Transparent fill, `1px solid #FFD8B8` border, `#FFFFFF` text, hover `#742004`.
- **Cards (`border-radius: 18px–29px`):**
  - Cream Card (`#FFFAF5`) with `1px solid #EADBD0` border and warm-tinted shadow (`0 9px 26px #56250914, 0 2px 5px #5625090b`).
- **Eyebrow Badges:**
  - Light: `4px 10px` padding, `1px solid #DBA24E`, `#FFF0D6` fill, `#6F2913` uppercase `0.6875rem` text, `7px` `#BC3D0E` leading dot.
  - Dark: `#2B190F` fill, `#9C632E` border, `#FFD796` text, `#FFB554` leading dot.
- **Ruled Heading Accent:** `86px × 3px` gradient bar (`#FFC85A → #C23A09`) above section `<h2>` headings.
- **Inputs & Forms (Workshop Registration):**
  - Label positioned above input (`0.8125rem`, weight `750`), `min-height: 46px`, `border-radius: 10px`, `1px solid #C7A98D`, `#FFFAF2` background, `#A5320A` focus outline. Validation messages reported cleanly per field.
- **Icons:** Single locked icon weight (`regular`) throughout each page; no mixed weights.

---

## 5. Layout Principles & 3-Page Architecture
- **Container:** `width: min(100% - var(--gutter) * 2, 1328px)`, centered, with `--gutter: clamp(18px, 3.8vw, 56px)`.
- **Shared Sticky Header (`SiteHeader`):** `83px` min-height, 3-column grid (`auto 1fr auto`), active route highlighted with `#FFE2B5` pill (`#922805` text). Below `1110px`, collapses into an accessible toggle menu with `Escape` key dismissal and `ResizeObserver` `--header-height` tracking.
- **Shared Footer (`SiteFooter`):** Rounded (`26px`) Dark Roast (`#24140E`) container with 4-column grid (Brand, Services, Company, Contact), bottom sun-rays & architectural arches SVG line-art (`#DF943F`), and legal row.
- **Page 1 — Home (`/`):**
  1. Asymmetric Hero (`46fr / 54fr`) with `Customer Acquisition Expert` badge, *"From Code to Customers."* headline, CTA, 3 outcomes, and growth dashboard visual.
  2. Curved Dark Roast Results Ribbon (`250+`, `100+`, `3.5×`, `90%`).
  3. Services (`Build. Grow. Convert.`): Asymmetric 12-column bento grid (for Stitch upgrade) or 3-column service cards (`Technology & Development`, `Digital Marketing`, `Lead Generation & Automation`).
  4. Dark Roast Single-Partner Banner (`Strategy`, `Implementation`, `Growth`).
  5. 5-Step Process Timeline (`01 Understand` → `05 Optimize`).
  6. Industries Strip (`Education`, `Healthcare`, `Real Estate`, `E-commerce`, `Manufacturing`, `& More`).
  7. Diagonal-Clipped Case Study Panel (`Pune, Maharashtra · 300+ Admissions in 60 Days`) with expandable details.
  8. Selected Client Work Horizontal Scroll Rail (3 cards desktop / 2 tablet / 1 mobile).
  9. Terracotta Rust Closing Contact Panel (`Let’s Build Your Growth System.`).
- **Page 2 — About Us (`/about`):**
  1. Grid-paper Asymmetric Hero (`46fr / 54fr`) with rotated-backing dashboard photo (`sepia(.85)`).
  2. Who We Are (`46fr / 54fr` team photo + copy).
  3. Founder Spotlight (`42fr / 58fr` in `#F8E8CF` container: Kiran Hajare, `6 years`, `1,000+` campaigns, `100+` niches).
  4. What We Do (2-column Meta Ads cards).
  5. Dark Roast Commitment Panel (`55fr / 45fr` with 4 policy/security check items).
  6. Terracotta Rust Closing CTA Panel.
- **Page 3 — Our Workshop (`/workshop`):**
  1. Grid-paper Asymmetric Hero (`46fr / 54fr`) with session meta (`Asia/Kolkata` IST, `Live on Zoom · 90 min`) and `Reserve My Seat` CTA.
  2. Dark Roast Live IST Countdown Banner (`Days`, `Hours`, `Minutes`, `Seconds`).
  3. 6-Lesson Curriculum Grid (`3 cols` desktop / `2 cols` tablet / `1 col` mobile).
  4. Target Audience Strip (`#FAE7CB`, 4 segments).
  5. Host Bio Section (`Kiran Hajare`).
  6. Dark Roast Registration Split (`43fr / 57fr`) with Cream Card `Reserve Your Seat` form (`Full Name`, `WhatsApp Number`, `Email Address`, `Business / What You Sell`) generating a validated `mailto:` draft.
  7. Terracotta Rust Closing CTA Panel.

---

## 6. Responsive Rules
- **1110px:** Header switches to compact menu toggle; Project rail shows 2 cards.
- **980px / 720px:** Footer reflows from 4 columns → 3 columns → 2-column auto-fit.
- **860px / 760px:** All hero, case-study, commitment, and registration split layouts collapse cleanly to `1fr` single column.
- **Touch Targets:** Minimum `44px` height on all interactive buttons, nav links, and form inputs. Zero horizontal overflow on any viewport.

---

## 7. Motion & Interaction
- **Carousel Rail:** CSS `scroll-snap-type: x mandatory` paired with `ResizeObserver` and `aria-disabled` prev/next buttons + screen-reader status announcements.
- **Workshop Countdown:** Live 1-second interval in `Asia/Kolkata` IST; gracefully falls back to `Preview` when timestamps are unset.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables smooth scrolling and transitions (`0s`).

---

## 8. Anti-Patterns (Banned)
- No emojis anywhere.
- No `Inter`, `Georgia`, `Times New Roman`, or `Garamond` fonts.
- No pure black (`#000000`).
- No neon glows or purple/blue AI gradients.
- No generic 3-equal-card horizontal feature rows in Stitch-generated upgrades.
- No `"Scroll to explore"`, `"Swipe down"`, or bouncing chevron filler.
- No AI copywriting clichés (`"Elevate"`, `"Seamless"`, `"Unleash"`, `"Next-Gen"`).
