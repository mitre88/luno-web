# Luno — product website

The marketing site, privacy policy, support, and terms for **Luno**, a kawaii
mindfulness companion for iPhone.

## Stack

- Next.js 15 (App Router, TypeScript strict)
- Tailwind CSS 4
- Lightweight custom i18n (English, Spanish, French)
- next-themes (light + dark, system default, dark-forward)
- Framer Motion for gentle, breath-paced reveals

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be routed to your preferred language.

## Structure

- `src/app/[locale]/page.tsx` — landing page
- `src/app/[locale]/privacy` — privacy policy
- `src/app/[locale]/support` — support & FAQ
- `src/app/[locale]/terms` — terms of service
- `src/dictionaries/{en,es,fr}.json` — all copy, per language
- `src/components` — shared UI (mascot, starfield, phone mockup, header, footer)

## Design

Colors, typography, and the Luno mascot mirror the iOS app's design system.
Deep indigo and lavender with a single warm-gold spark; everything rounded,
nothing sharp.

© 2026 Luno
