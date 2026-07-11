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
4. `Day01Arrival` (Sun 19)
5. `Day02NightTrain` (Mon 20 — old Delhi by day, night train to Agra)
6. `AgraScene` — the pinned sunrise centerpiece (Day 03 · Tue 21)
7. `Day04Everything` (Wed 22 — Akshardham, Dwarka sweets, Qutub sunset, ramen)
8. `Day05Departure` (Thu 23)
9. `BookingChecklist`
10. `FoodMarquee` — infinite marquee of every food stop (§5.6)
11. `Footer`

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

1. **Sky (signature #1)** — a fixed backdrop whose radial "orb" travels and recolours with *global* scroll progress, tracking the trip's chronology: **night (hero) → arrival dusk (Day 1) → dawn at the gurudwara (Day 2) → deep night on the train (Day 2 end) → TAJ SUNRISE, the brightest peach moment of the page (Agra scene) → daytime gold (Day 4) → Qutub sunset rose (Day 4 end) → final night (footer)**. Implement with `useScroll()` (no target) → interpolate keyframe stops (orb position %, rgba color, bg tint) → CSS variables via `useMotionValueEvent`. Add a slow parallax particle/star layer (adapt a 21st.dev "Backgrounds"/"Shaders" component, recolored, low opacity).
2. **Hero** — staggered entrance on load (variants, stagger 0.08): the route line `DEL · AGR · DEL` draws in (SVG `pathLength`), headline words rise with blur-to-sharp, meta row fades up. Headline: *"Five days, one city, us."* with "us." italic marigold. Magnetic hover/shimmer on the scroll cue. Consider a 21st.dev "Texts" component (blur-reveal / mask reveal) for the headline.
3. **AgraScene (signature #2, pinned)** — this is now a true **sunrise** scene, since the couple sleeps in Agra and enters the Taj at first light. Container 320vh, child `sticky top-0 h-screen`. Bind `useScroll({ target, offset: ["start start","end end"] })`:
   - A sun orb rises from below the horizon across progress 0→0.6 (`useTransform` y + scale + opacity), turning the local sky from near-black to rose to peach — the page's single brightest moment.
   - A **line-drawn Taj Mahal SVG self-draws** (`pathLength` 0→1 across progress 0→0.55): plinth, main dome + finial, two chhatris, four minarets, arched iwan — elegant 2px ivory strokes emerging from darkness with the light.
   - Five caption steps crossfade in sequence (progress buckets), each = big Instrument Serif line + mono sub-line. Copy: §6 Day 03.
4. **Day timelines** — each stop: `whileInView` rise+fade, 50ms stagger; the dashed connector line *draws downward* (scaleY, origin-top) as the section enters; timestamps flip in like a departure board (per-character y-mask slide).
5. **Section headers** — day chip slides from left; header text reveals with a clip-path wipe; a faint oversized day numeral ("02") parallaxes slower than content behind each section.
6. **FoodMarquee** — infinite two-row marquee, opposite directions, pause on hover: "malai chaap · dahi bhalle · kachori · jalebi · bedai-jalebi · chole bhature · Evergreen sweets · tantanmen · cloud pudding · Moolchand parathas". Adapt a 21st.dev marquee/logo-strip.
7. **BookingChecklist** — cards rise in with stagger; hover lift + marigold border-glow; checkable state (localStorage) with a springy SVG tick draw.
8. **ProgressRail** — top 2px marigold bar (scaleX = smoothed progress); left rail dot glides on `useSpring`; current-day label crossfades via `AnimatePresence` (per-section `useInView`, amount 0.35).
9. **Footer** — big italic *"Delhi, but ours."* letters rise one-by-one on view; a tiny heart pulses once.

Restraint rule: the two signatures are the sky and the Agra sunrise. Everything else supports them; cut any effect that competes.

---

## 6 · ITINERARY CONTENT (final — render verbatim, do not rewrite facts)

**Hero meta:** Dates *19–23 July 2026* · Base *The Hosteller, Ashram (New Friends Colony)* · Weather *Monsoon — pack umbrellas* · Sub-line: *"Delhi in the monsoon — sunrise marble, a midnight city swap, chaat crawls and one very serious bowling match."*

### DAY 01 · SUN 19 — "You land, we breathe"
Intro: An easy first evening on purpose — travel days deserve soft landings. One pretty walk, one glasshouse dinner, early night.
- **13:00 — Touchdown, IGI T1** `move` · Cab straight to The Hosteller (Ashram Chowk), ~1 hr. Check in, dump the suitcase.
- **15:30 — Nap + freshen up** `rest`
- **17:45 — Lodhi Garden, golden hour** `optional` · 10 min away. Monsoon-green lawns, 15th-century tombs, zero effort. *(Swaps if we'd rather: Champa Gali's fairy-lit café lane in Saket, or Hauz Khas Fort lakeside at sunset.)*
- **19:45 — Dinner at MKT, The Chanakya** `food` · Chanakyapuri's glasshouse food hall — pick two cuisines, share everything.
- **22:00 — Lights out** `rest` · Proper sleep — tomorrow starts at dawn.

### DAY 02 · MON 20 — "Old Delhi, then the night train"
Intro: The classic loop by day — and by night, we swap cities. Pack a small overnight bag; the big suitcase stays in Delhi.
- **06:15 — Bangla Sahib at dawn** · The sarovar before the city wakes. Kada prasad, heads covered, quiet.
- **08:00 — Connaught Place stroll** `food` · Inner circle while it's empty. Coffee only — save the appetite.
- **10:15 — Chandni Chowk chaat crawl** `food` · Natraj Dahi Bhalle (opens 10:30) → Jung Bahadur Kachori → Old Famous Jalebi Wala. Graze like professionals.
- **13:00 — Hostel, AC, nap** `rest` · Recharge through the hottest hours; pack the overnight bag.
- **18:00 — Early dinner: Sardar Ji Malai Chaap Wale, Jangpura** `food` · The chaap place of Delhi, five minutes from our door. Malai chaap, rumali roti, no regrets.
- **19:00 — Cab to New Delhi station** `move ~30 min`
- **20:10 — Kerala Express to Agra** `move` · NDLS 20:10 → Agra Cantt 22:25. (Backup: UP Sampark Kranti 20:00.)
- **22:50 — The Hosteller, Agra** `rest` · Auto from the station, ~20 min. Minutes from the Taj's east side. Asleep by midnight — alarm 04:45, and it's worth it.

### DAY 03 · TUE 21 — AGRA AT SUNRISE (pinned scene captions, in order)
1. "Tuesday, 4:45 AM" — *The Hosteller Agra · ten minutes from the East Gate*
2. "Gates open at first light" — *05:05 entry · sunrise 05:35 · e-tickets booked*
3. "**The Taj, before the world wakes**" (italic) — *cool marble, monsoon light, almost no one else*
4. "Bedai–jalebi, then the Fort" — *Deviram breakfast · Agra Fort 10:45–12:45 · long AC lunch after*
5. "Gatimaan home, 160 km/h" — *Agra Cantt 17:35 → Nizamuddin 19:30 · Moolchand parathas for dinner*

(Timeline detail for the data file: 04:45 wake `rest` · 05:05 Taj East Gate at opening · 05:15–08:15 Taj Mahal in sunrise light · 08:45 Deviram bedai-jalebi `food` · 09:30 back to the hostel — shower, check out, leave bags `rest` · 10:45 Agra Fort · 12:45 long AC lunch + café hours (Dasaprakash / Pinch of Spice) `food` — the anti-exhaustion buffer, no extra monuments · 16:45 Agra Cantt, collect bags en route `move` · 17:35 Gatimaan 12049 `move` · 19:30 Nizamuddin, 10 min to the hostel · 20:00 Moolchand parathas `food` · crash.)

### DAY 04 · WED 22 — "Ten thousand years to a bowl of ramen"
Intro: The everything day — a boat ride through history, a bowling showdown, **sweets from Evergreen fresh for tomorrow's flight**, and a sunset that ends in ramen.
- **09:00 — Bhogal ke chole bhature** `food` · Walking distance. The exact breakfast this neighbourhood is famous for.
- **10:15 — Cab to Akshardham** `move ~15 min`
- **10:30 — Akshardham, the exhibitions** · Hall of Values, the giant-screen film, the boat ride through 10,000 years of India. **Phones go in the cloakroom, carry cash.**
- **13:30 — Blue Line to Dwarka** `move ~75 min` · Akshardham station → Dwarka, one line, seated, AC — the built-in rest.
- **14:50 — Cafe D Milano** `food` · Right by Vegas Mall. Coffee + a proper bite.
- **15:35 — Bowling at Timezone, Vegas Mall** · Four lanes, loser buys dessert.
- **16:40 — Evergreen, Sector 10 — the sweets haul** `food` · Boxes for home, chai for now. **Ask the hostel to refrigerate the milk sweets overnight.**
- **17:25 — Cab to Qutub Minar** `move ~50 min` · Southbound arc via Vasant Kunj — naps permitted.
- **18:20 — Qutub Minar at golden hour** · Sandstone goes amber, sunset ~19:15. The photos happen here.
- **19:45 — Zuru Zuru, Shahpur Jat** `food` · Ten minutes from Qutub. Tantanmen, togarashi fries, cloud pudding to finish. Table's reserved. (Open Wednesdays.)
- **22:15 — Home** `rest` · Sweets into the fridge.

Pressure-valve callout: *If we're fading by afternoon: bowling drops to 5 frames, or Qutub becomes a drive-past. The exhibitions, the sweets and the ramen stay.*

### DAY 05 · THU 23 — "Sweets in hand, home"
- **06:45 — Leave the hostel** `move` · Evergreen boxes out of the fridge, into the cab.
- **07:45 — IGI Terminal 1** · Comfortably early for the 10:00 flight.
- **10:00 — Wheels up** · Until next time. ♥

### BOOKING CHECKLIST (5 cards, checkable)
1. **Train out · Kerala Express 12626, Mon 20 July** — New Delhi 20:10 → Agra Cantt 22:25, 3A/CC. (Backup: UP Sampark Kranti 12448, NDLS 20:00 → 22:10.) Book on IRCTC today.
2. **Stay · The Hosteller Agra, night of 20 July** — private room, Taj East Gate side. One night.
3. **Train back · Gatimaan Express 12049, Tue 21 July** — Agra Cantt 17:35 → Nizamuddin 19:30, CC class. Sells out — book today. (Off Fridays only.)
4. **Taj · Taj Mahal e-tickets** — Online for 21 July, East Gate, first-light entry. (Closed Fridays; Tuesday is open.)
5. **Ramen · Zuru Zuru, Wed 22, 7:45 PM** — Small room in Shahpur Jat; call ahead or expect a wait.

Footer: **"Delhi, but ours."** · *19–23 July 2026 · planned with love (and a spreadsheet brain)*

---

## 7 · File structure (target)

```
app/
  layout.tsx        # fonts, metadata (title "Our Delhi Days"), Lenis provider
  page.tsx          # assembles sections
  globals.css
components/
  sections/  Hero.tsx Day01.tsx Day02.tsx AgraScene.tsx Day04.tsx Day05.tsx
             BookingChecklist.tsx FoodMarquee.tsx Footer.tsx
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
- **Cards** → booking checklist hover treatment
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
5. Hero + marquee + checklist + footer polish; pull 21st.dev pieces where listed
6. Reduced-motion + mobile pass → Lighthouse → deploy to Vercel