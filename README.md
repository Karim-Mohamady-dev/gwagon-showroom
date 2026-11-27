# G-Wagon Showroom — G-CLASS

An original rebuild from a video description (reel by "Umair Web app developer": "Scroll down. Watch a G-Wagon build itself, piece by piece."). All code, copy and illustrations were written for this project — no source code, images or photos from the video were copied. The car is drawn as an SVG side profile; there are no external images.

## What it is

A dark, scroll-driven demo showroom for the G-Class. Near-black background, orange/amber glow, and a G-Wagon on a lit platform that assembles itself as you scroll.

## Features

- **Scroll-driven assembly** — a 420vh section with a sticky SVG G-Wagon. Scroll progress (computed from the section's bounding rect against the viewport) drives six stages: Chassis, Body, Wheels, Lights, Grille, Roof rack. Each SVG part group fades/slides in at its stage threshold (0, 0.18, 0.36, 0.54, 0.72, 0.88), a side checklist ticks off as stages complete, a progress bar shows the percentage, and a "Replay build" button scrolls back to the top of the section. `prefers-reduced-motion` shows the fully built car statically.
- **Hero** — "G-CLASS / The icon, built before your eyes." with a CTA scrolling to the build.
- **Specs** — engine, horsepower, 0–100 km/h, top speed and price-from, counting up when scrolled into view via IntersectionObserver.
- **Colour picker** — Black / Silver / Graphite, changing the SVG body colour live (hero, build and colour-preview cars).
- **Trim selector** — G 450d ($118,500), G 500 ($139,900), AMG G 63 ($189,500). Selecting a trim updates the price and specs.
- **Reservation form** — modal with name, phone/email, preferred date (must be in the future) and trim pre-filled from the selection. Validates with error messages; on submit shows a confirmation with a demo reference number (e.g. `GW-123456`). No real booking is made.
- **Bilingual** — English / Arabic toggle in the header, full RTL for Arabic. All strings live in `locales/en/common.json` and `locales/ar/common.json` with identical key structure.
- **Persistence** — chosen language, colour and trim are saved in localStorage. The reservation is not persisted; the demo confirmation is shown once.

## Demo data

All prices, specs and the reservation flow are demo data for illustration only. The UI and footer state this clearly: "Demo showroom — no real reservations or sales".

## Run

```bash
npm run build   # tsc -b && vite build
npm run dev     # local dev server
npm run preview # serve the production build
```

Stack: React 19 + TypeScript + Vite + Tailwind CSS v4, `@phosphor-icons/react`.
