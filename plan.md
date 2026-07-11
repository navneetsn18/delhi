# PROJECT BRIEF — "Our Delhi Days" (Next.js + Framer Motion, deployed on Vercel)

> **How to use this file:** Drop it in an empty folder, open Claude Code, and say:
> *"Read DELHI-TRIP-SITE-SPEC.md and build the entire project exactly as specified. Use Context7 for Motion/Next.js API references and 21st.dev for component inspiration/installs."*
> Everything Claude Code needs — content, design system, animation specs, stack, deploy steps — is in this file. Do not invent itinerary content; the data in §6 is final.

---

## 1 · What this is

A one-page, scroll-driven storytelling website — an itinerary for a 5-day Delhi + Agra couple's trip (19–23 July 2026). Think Apple product page energy: the page *is* the journey. The girlfriend opens the link on her phone and scrolls through the whole trip, day by day, with cinematic animations.

**Tone:** romantic but not cheesy, editorial, confident. Dark, atmospheric, monsoon-Delhi.
**Audience device:** primarily a phone (~390px). Must feel incredible on mobile first, scale up to desktop.

---

## 2 · Stack (exact)

| Layer | Choice |
|---|---|
| Framework | Next.js 15, App Router, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | `motion` package (Framer Motion) — import from `motion/react`; every animated component is `"use client"` |
| Fonts | `next/font/google`: **Instrument Serif** (display, incl. italic), **Outfit** (body), **IBM Plex Mono** (times/labels) |
| Components | shadcn/ui base + curated installs from **21st.dev** (see §8) |
| Smooth scroll | `lenis` |
| Deploy | Vercel (see §10) |

**Reference tooling while building (important):**
- Use the **Context7 MCP** for API accuracy. Library ID for Motion docs: `/websites/motion_dev`. Query it for: `useScroll` + `useTransform` scroll-linked patterns, sticky/pinned sections, `whileInView` viewport reveals, `useAnimate` + `useInView`, `AnimatePresence`, `useSpring` smoothing, and Next.js App Router `"use client"` requirements. Also resolve `/vercel/next.js` for App Router / `next/font` / metadata questions.
- Use **21st.dev** (https://21st.dev) for ready-made component patterns — browse categories **Heroes, Backgrounds, Texts, Shaders, Scroll Areas, Cards, Footers**. Components install via the shadcn registry pattern: `npx shadcn@latest add "<21st.dev component registry URL>"`. If the 21st.dev **Magic MCP** is available, use it to search; otherwise browse and adapt. Re-skin everything to the §4 design system — never ship a component with its default palette or demo copy.

Verified Motion API notes (from Context7 — keep these):
```tsx
"use client"
import { motion, useScroll, useTransform, useInView, useAnimate } from "motion/react"

// scroll-linked, per-section:
const ref = useRef(null)
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
const y = useTransform(scrollYProgress, [0, 1], [60, -60])

// viewport reveal:
<motion.li initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
```

---

## 3 · Page architecture

Single route `/`. Sections in order — each a component in `components/sections/`:

1. `Hero` — full viewport
2. `SkyBackdrop` — fixed, global, scroll-driven (behind everything)
3. `ProgressRail` — fixed UI (top progress bar + left rail with travelling dot + current-day label; rail hidden < 760px)
4. `Day01CitySwap` (Sun 19 — land, MKT, night train to Agra)
5. `AgraScene` — the pinned sunrise centerpiece (Day 02 · Mon 20)
6. `Day03Easy` (Tue 21 — Moolchand, Akshardham, bowling, chaap)
7. `Day04Classic` (Wed 22 — Bangla Sahib to ramen)
8. `Day05Departure` (Thu 23)
9. `BookingChecklist`
10. `SuggestedPlaces` — swap-in ideas grid (§6)
11. `TripKit` — carry list, dos & don'ts, reminders, prices (§6)
12. `FoodMarquee` — infinite marquee of every food stop (§5.6)
13. `Footer`

Data lives in `lib/itinerary.ts` (typed objects rendered by a generic `DayTimeline`). Content = §6 verbatim.

---

## 4 · Design system

**Palette (CSS vars / Tailwind theme):**
- `--ink: #0c0f21` (midnight base, page bg)
- `--ivory: #f3edde` (primary text — Taj marble)
- `--marigold: #e8b44c` (accent — garlands, times, progress)
- `--rose: #e2795c` (Agra sandstone dawn — Agra scene only)
- `--mist: #8b90a6` (secondary text, monsoon haze)
- borders: `rgba(243,237,222,.14)`

**Type roles:**
- Display: Instrument Serif, tight line-height (~0.98), italics in marigold for emphasis words
- Body: Outfit 300/400/500
- Utility: IBM Plex Mono for all timestamps, eyebrows, labels — uppercase, letter-spacing 0.26–0.34em, tiny sizes (10–12px). Departure-board vibe.

**Texture:** subtle SVG noise overlay ~5% opacity, fixed, above the sky, below content.

**Tag pills** on timeline stops: mono, uppercase, 1px border, rounded-full. Categories: `food` (marigold), `move` (soft teal `#9fd0c9`), `rest` (soft lilac `#c9a7e0`), default (mist).

---

## 5 · Animation spec ("cool animations everywhere", but orchestrated)

Global rules: ease `[0.22, 1, 0.36, 1]`; reveals 0.6–0.9s with `viewport={{ once: true }}`; `useSpring` (stiffness ~90, damping ~28) smooths all scroll-linked values; `useReducedMotion()` respected everywhere (fall back to opacity-only). Lenis for buttery scroll.

1. **Sky (signature #1)** — a fixed backdrop whose radial "orb" travels and recolours with *global* scroll progress, tracking the trip's chronology: **night (hero) → arrival dusk (Day 1) → deep midnight on the train (Day 1 end) → TAJ SUNRISE, the brightest peach moment of the page (Agra scene) → daytime gold (Days 3–4) → Qutub sunset rose (Day 4 end) → final night (footer)**. Implement with `useScroll()` (no target) → interpolate keyframe stops (orb position %, rgba color, bg tint) → CSS variables via `useMotionValueEvent`. Add a slow parallax particle/star layer (adapt a 21st.dev "Backgrounds"/"Shaders" component, recolored, low opacity).
2. **Hero** — staggered entrance on load (variants, stagger 0.08): the route line `DEL · AGR · DEL` draws in (SVG `pathLength`), headline words rise with blur-to-sharp, meta row fades up. Headline: *"Five days, one city, us."* with "us." italic marigold. Magnetic hover/shimmer on the scroll cue. Consider a 21st.dev "Texts" component (blur-reveal / mask reveal) for the headline.
3. **AgraScene (signature #2, pinned)** — a true **sunrise** scene: the couple sleeps minutes from the gate and enters at first light. Container 320vh, child `sticky top-0 h-screen`. Bind `useScroll({ target, offset: ["start start","end end"] })`:
   - A sun orb rises from below the horizon across progress 0→0.6 (`useTransform` y + scale + opacity), turning the local sky from near-black to rose to peach — the page's single brightest moment.
   - A **line-drawn Taj Mahal SVG self-draws** (`pathLength` 0→1 across progress 0→0.55): plinth, main dome + finial, two chhatris, four minarets, arched iwan — elegant 2px ivory strokes emerging from darkness with the light.
   - Five caption steps crossfade in sequence (progress buckets), each = big Instrument Serif line + mono sub-line. Copy: §6 Day 02.
4. **Day timelines** — each stop: `whileInView` rise+fade, 50ms stagger; the dashed connector line *draws downward* (scaleY, origin-top) as the section enters; timestamps flip in like a departure board (per-character y-mask slide).
5. **Section headers** — day chip slides from left; header text reveals with a clip-path wipe; a faint oversized day numeral ("02") parallaxes slower than content behind each section.
6. **FoodMarquee** — infinite two-row marquee, opposite directions, pause on hover: "malai chaap · dahi bhalle · kachori · jalebi · bedai-jalebi · Moolchand parathas · kada prasad · Evergreen sweets · tantanmen · cloud pudding". Adapt a 21st.dev marquee/logo-strip.
7. **BookingChecklist** — cards rise in with stagger; hover lift + marigold border-glow; checkable state (localStorage) with a springy SVG tick draw.
8. **SuggestedPlaces** — masonry-ish card grid; cards tilt subtly toward cursor on desktop (`whileHover` rotate/translate), stagger in on view; each card has a mono "WHERE IT FITS" footer line.
9. **TripKit** — four sub-blocks (Carry / Dos & Don'ts / Reminders / Prices) as an accordion or segmented tabs with `AnimatePresence` height transitions; list items cascade in; the prices render as a mono "receipt" table that types in row by row.
10. **ProgressRail** — top 2px marigold bar (scaleX = smoothed progress); left rail dot glides on `useSpring`; current-day label crossfades via `AnimatePresence` (per-section `useInView`, amount 0.35).
11. **Footer** — big italic *"Delhi, but ours."* letters rise one-by-one on view; a tiny heart pulses once.

Restraint rule: the two signatures are the sky and the Agra sunrise. Everything else supports them; cut any effect that competes.

---

## 6 · CONTENT (final — render verbatim, do not rewrite facts)

**Hero meta:** Dates *19–23 July 2026* · Base *The Hosteller, Ashram (New Friends Colony)* · Weather *Monsoon — pack umbrellas* · Sub-line: *"Delhi in the monsoon — sunrise marble, a midnight city swap, chaat crawls and one very serious bowling match."*

### DAY 01 · SUN 19 — "Land, dine, swap cities"
Intro: A deliberately tiny first day: one five-minute dinner, then a train that puts us ten minutes from the Taj by midnight. Small overnight bag; the big suitcase stays in Delhi.
- **13:00 — Touchdown, IGI T1** `move` · Cab straight to The Hosteller (Ashram Chowk), ~1 hr. Check in, drop the suitcase, pack the overnight bag.
- **15:00 — Nap + freshen up** `rest` · Genuinely rest — tonight ends late and tomorrow starts at dawn. Nothing else planned today, on purpose.
- **18:00 — Early dinner: Sardar Ji Malai Chaap Wale, Jangpura** `food` · The chaap place of Delhi, five minutes from our door. Malai chaap, rumali roti, no regrets.
- **19:15 — Auto to Hazrat Nizamuddin** `move ~15 min`
- **20:00 — UP Sampark Kranti (12448) to Agra** `move` · Starts from NZM itself — 3A, window side. Doze; this is bonus sleep. *(Departure shows as 20:00–20:10 depending on the chart; arrival ~22:15–23:00. Confirm on IRCTC.)*
- **23:15 — The Hosteller, Agra** `rest` · Auto from Agra Cantt, ~20 min, Taj East Gate side. Straight to bed — alarm 04:45, and it's worth it.

### DAY 02 · MON 20 — AGRA AT SUNRISE (pinned scene captions, in order)
1. "Monday, 4:45 AM" — *The Hosteller Agra · ten minutes from the East Gate*
2. "Gates open at first light" — *05:05 entry · sunrise 05:35 · e-tickets booked*
3. "**The Taj, before the world wakes**" (italic) — *cool marble, monsoon light, almost no one else*
4. "Bedai–jalebi, then the Fort" — *Deviram breakfast · Agra Fort 10:45–12:45 · long AC lunch after*
5. "Gatimaan home, then nothing at all" — *Agra Cantt 17:35 → Nizamuddin 19:30 · dinner at our hostel, feet up*

(Timeline detail for the data file: 04:45 wake `rest` · 05:05 Taj East Gate at opening · 05:15–08:15 Taj Mahal in sunrise light · 08:45 Deviram bedai-jalebi `food` · 09:30 back to the hostel — shower, check out, leave bags `rest` · 10:45 Agra Fort · 12:45 long AC lunch + café hours (Dasaprakash / Pinch of Spice) `food` — the anti-exhaustion buffer, no extra monuments · 16:45 Agra Cantt, collect bags `move` · 17:35 Gatimaan 12049 `move` · 19:30 Nizamuddin, 10 min home · 20:00 dinner at The Hosteller's café — zero plans, phones on charge, us on the terrace `rest` · early night.)

### DAY 03 · TUE 21 — "Parathas, ten thousand years, a strike or two"
Intro: The easy day, by design. A famous breakfast, one grand temple, and the bowling showdown — all within a short hop of home.
- **09:30 — Moolchand parathas** `food` · Five minutes away, Delhi's most famous roadside breakfast. Get the aloo-pyaaz and the mixed.
- **10:30 — Hostel, AC, nothing** `rest` · Digest, laze, zero guilt.
- **14:15 — Cab to Akshardham** `move ~15 min`
- **14:30 — Akshardham, the exhibitions** · Hall of Values, the giant-screen film, the boat ride through 10,000 years of India. **Phones go in the cloakroom, carry cash.**
- **18:30 — Bowling at Yes Minister, Ansal Plaza** · Six proper lanes, sports-bar energy, ~25 min from Akshardham. Loser buys dessert; tiebreak at the pool table.
- **20:15 — Dinner at MKT, The Chanakya** `food` · Twenty minutes from the lanes — Chanakyapuri's glasshouse food hall. Pick two cuisines, share everything.
- **22:00 — Home** `rest`

### DAY 04 · WED 22 — "Dawn prayers to midnight ramen"
Intro: The classic loop — old Delhi in the morning, a long nap through the heat, then **sweets from Evergreen fresh for tomorrow's flight**, sandstone at sunset, and ramen to finish.
- **06:15 — Bangla Sahib at dawn** · The sarovar before the city wakes. Kada prasad, heads covered, quiet.
- **08:00 — Connaught Place stroll** `food` · Inner circle while it's empty. Coffee only — save the appetite.
- **10:15 — Chandni Chowk chaat crawl** `food` · Natraj Dahi Bhalle (opens 10:30) → Jung Bahadur Kachori → Old Famous Jalebi Wala. Graze like professionals.
- **12:45 — Hostel, AC, long nap** `rest` · Three-plus hours. Non-negotiable — it's what makes tonight fun instead of tiring.
- **16:30 — Cab south** `move ~30 min`
- **17:00 — Evergreen Sweet House, Green Park — the sweets haul** `food` · The original branch, right on the way to Qutub. Boxes for home, chai for now. **Ask the hostel to refrigerate the milk sweets overnight.**
- **17:50 — Qutub Minar, 10 min down the road** `move`
- **18:00 — Qutub Minar at golden hour** · Sandstone goes amber, sunset ~19:15. The photos happen here.
- **19:45 — Zuru Zuru, Shahpur Jat** `food` · Ten minutes from Qutub. Tantanmen, togarashi fries, cloud pudding to finish. Table's reserved. (Open Wednesdays; they're reportedly shut Tuesdays — dodged.)
- **22:00 — Home** `rest` · Sweets into the fridge.

### DAY 05 · THU 23 — "Sweets in hand, home"
- **06:45 — Leave the hostel** `move` · Evergreen boxes out of the fridge, into the cab.
- **07:45 — IGI Terminal 1** · Comfortably early for the 10:00 flight.
- **10:00 — Wheels up** · Until next time. ♥

### BOOKING CHECKLIST (5 cards, checkable)
1. **Train out · UP Sampark Kranti 12448, Sun 19 July** — H. Nizamuddin ~20:00 → Agra Cantt ~22:15–23:00, 3A. Starts from NZM. Book on IRCTC today.
2. **Stay · The Hosteller Agra, night of 19 July** — private room, Taj East Gate side. One night.
3. **Train back · Gatimaan Express 12049, Mon 20 July** — Agra Cantt 17:35 → Nizamuddin 19:30, CC class. Sells out — book today. (Off Fridays only.)
4. **Taj · Taj Mahal e-tickets** — Online for Mon 20 July, East Gate, first-light entry. (Closed Fridays; Monday is open.)
5. **Ramen · Zuru Zuru, Wed 22, 7:45 PM** — Small room in Shahpur Jat; call ahead or expect a wait.

### SUGGESTED PLACES (swap-in ideas — pick any, we'll slot it)
Each card: name, one-liner, and a mono "WHERE IT FITS" line.
1. **Humayun's Tomb** — the Taj's great-grandfather in red sandstone, 10 min from the hostel. · FITS: any free golden hour.
2. **Lodhi Garden** — monsoon-green lawns around 15th-century tombs, free entry. · FITS: an easy morning or evening walk.
3. **Champa Gali, Saket** — fairy-lit courtyard lane of cafés and studios. · FITS: before Qutub on Wed (they're 15 min apart).
4. **Hauz Khas Fort + lake** — ruins, deer park and a lakeside sunset. · FITS: swap for CP stroll or a spare evening.
5. **Agrasen ki Baoli** — the stepwell film sets love, 5 min from CP. · FITS: slot into Wed morning after coffee.
6. **Lotus Temple** — the marble lotus, 15 min from the hostel (closed Mondays). · FITS: Tue morning before Akshardham.
7. **Dilli Haat, INA** — state-wise crafts + regional food stalls; entry ~₹30. · FITS: souvenir run, any afternoon.
8. **Khan Market** — bookshops, Big Chill Cakery, people-watching. · FITS: lazy brunch or dessert stop.
9. **Bhogal ke chole bhature** — the neighbourhood's famous breakfast, walking distance. · FITS: swap for any morning.

### TRIP KIT

**Things to carry**
- Small overnight bag for the Agra night (big suitcase stays in Delhi)
- Original photo IDs — needed for both trains and hotel check-in
- Compact umbrellas or ponchos (it's peak monsoon)
- Power bank + cables; zip pouch to rain-proof phones
- ORS/electrolyte sachets, sunscreen, caps
- Comfortable grippy footwear — wet marble is slippery
- ₹3–4k cash for autos, street food and cloakrooms
- Metro card or DMRC app; IRCTC tickets downloaded offline
- A scarf each for Bangla Sahib (head cover; they also lend them)

**Dos & don'ts**
- DO sleep on the Sunday train — Monday starts at 4:45 AM
- DO enter the Taj from the East Gate at opening; keep QR tickets ready
- DON'T carry food, tripods, drones or big bags into the Taj (small bag + water is fine; shoe covers provided)
- DON'T carry phones/cameras into Akshardham — everything electronic goes in the cloakroom; dress modestly
- DO cover heads and drop shoes at Bangla Sahib
- DO take the metro in and out of Chandni Chowk; wallets in front pockets; bargain everywhere
- DO drink only packaged/filtered water; go easy on day-1 street food
- DON'T stack anything after the Gatimaan on Monday — that evening is for doing nothing

**Reminders & warnings**
- Book NOW: 12448 (3A), Gatimaan (CC), Hosteller Agra room, Taj e-tickets, Zuru Zuru table — all five sell out or fill up in July
- Taj Mahal is closed on Fridays (doesn't affect us); Akshardham is closed Mondays (we go Tuesday)
- Kanwar Yatra season overlaps late July — expect occasional processions and traffic diversions in parts of Delhi; pad every cab leg by 20–30%
- Monsoon rule: if the sky opens, swap outdoor slots with indoor ones rather than pushing through
- Sunrise ~05:35, sunset ~19:15 through the trip
- Carry the ID used on the train booking

**Approx prices (per person, Indians — verify current rates when booking)**
- 12448 NZM→Agra, 3A: ~₹750–900
- Gatimaan Agra→NZM, CC: ~₹800–950 (meal included)
- The Hosteller Agra, private room: ~₹1,500–2,500/night
- Taj Mahal: ₹50 entry + optional ₹200 main-mausoleum add-on
- Agra Fort: ~₹50 · Qutub Minar: ~₹40 · Akshardham exhibitions: ~₹230
- Bowling: ~₹300–500 per game · Metro rides: ₹30–60
- Airport ↔ hostel cab: ~₹700–900 · city cab legs: ~₹200–500

Footer: **"Delhi, but ours."** · *19–23 July 2026 · planned with love (and a spreadsheet brain)*

---

## 7 · File structure (target)

```
app/
  layout.tsx        # fonts, metadata (title "Our Delhi Days"), Lenis provider
  page.tsx          # assembles sections
  globals.css
components/
  sections/  Hero.tsx Day01.tsx AgraScene.tsx Day03.tsx Day04.tsx Day05.tsx
             BookingChecklist.tsx SuggestedPlaces.tsx TripKit.tsx
             FoodMarquee.tsx Footer.tsx
  ui/        SkyBackdrop.tsx ProgressRail.tsx DayTimeline.tsx Pill.tsx
             TajSvg.tsx SectionHeader.tsx
lib/
  itinerary.ts      # typed content from §6
  useSectionLabel.ts
```

---

## 8 · 21st.dev shopping list (adapt, don't paste)

Browse these categories, pick one strong component each, re-skin to §4:
- **Heroes / Texts** → blur-or-mask text reveal for the hero headline
- **Backgrounds / Shaders** → subtle particle/aurora layer for the sky (low opacity; must not fight the orb)
- **Scroll Areas / Features** → sticky-scroll storytelling patterns to reference for AgraScene
- **Cards** → suggested-places grid + booking checklist hover treatments
- **Footers** → minimal centered footer base

Install pattern: `npx shadcn@latest add "<component registry URL from 21st.dev>"`.

---

## 9 · Quality bar / acceptance checklist

- [ ] Flawless at 390px width; no horizontal scroll ever
- [ ] `prefers-reduced-motion`: scroll effects collapse to gentle fades; pinned scene shows the finished Taj + caption 3 statically
- [ ] Lighthouse Performance ≥ 90 mobile (transforms/opacity only, no layout thrash, lazy-mount heavy layers)
- [ ] Fonts via `next/font` (no FOUT); SVGs inline
- [ ] All timestamps/labels in IBM Plex Mono; zero default-blue links; visible focus states
- [ ] Sky chronology matches §5.1 order — the Taj sunrise is the page's brightest moment
- [ ] iOS Safari: sticky + `100svh` (not `100vh`) verified

---

## 10 · Deploy (Vercel)

1. `git init && git add -A && git commit -m "our delhi days"` → push to a new GitHub repo
2. `npx vercel` (or import at vercel.com) — Next.js auto-detected, zero config
3. Promote to production; share the `*.vercel.app` link
4. Optional: OG image via `app/opengraph-image.tsx` — midnight-sky frame, "Our Delhi Days · 19–23 July" in Instrument Serif

---

## 11 · Build order for Claude Code

1. Scaffold `npx create-next-app@latest` (TS, Tailwind, App Router) → fonts → palette tokens → Lenis
2. `lib/itinerary.ts` from §6 → `DayTimeline` + `Pill` → all sections render statically
3. `SkyBackdrop` + `ProgressRail` (query Context7 `/websites/motion_dev` for `useScroll` / `useMotionValueEvent`)
4. `AgraScene` (draw `TajSvg` first, then bind scroll)
5. Hero + checklist + SuggestedPlaces + TripKit + marquee + footer polish; pull 21st.dev pieces where listed
6. Reduced-motion + mobile pass → Lighthouse → deploy to Vercel
