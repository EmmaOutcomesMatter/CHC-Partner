# CHC+ Innovations™ — Partnerships

The private partnership invitation for consulting firms joining us to scale CHC+ Innovations™ across local authorities in England.

**Built by [Outcomes Matter Consulting](https://outcomesmatter.co.uk)**

> ℹ️  **This is a private invitation.** The site is marked `noindex, nofollow` in both the HTML meta tag and the Vercel `X-Robots-Tag` header. It's intended only for named consulting firms we've already had a conversation with. Keep the URL out of public channels.

## The suite

This is the third piece of a three-part introduction to CHC+ Innovations™:

1. **The CHC analysis** — <https://chc-gap.vercel.app/>
2. **What is CHC+** — <https://chc-introduction.vercel.app/>
3. **Partnerships** — this site

## Page structure

A single-page interactive narrative:

- **Hero** — the partnership ask, green gradient matching chc.plus
- **The short version** — three-card orientation for readers who haven't read the other pieces
- **Momentum** — four stats showing product traction (80%+ drafting time reduction, zero rejected checklists, 4 LAs live, 148 still to reach)
- **Beyond CHC+ Innovations™** — four blocks placing CHC+ in the wider Plus Innovations™ suite, with sector recognition and the LGAi community
- **Why partners** — the scaling challenge and what we're looking for
- **The two routes** — referral partner (10% of licence fee, approx £2,500 per LA) vs co-delivery partner (share of delivery revenue)
- **How we partner** — four principles we hold firm on
- **Next steps** — a three-step way in
- **Contact** — email, public site, founder signature

## Tech stack

- React 18 + Vite
- Dosis + DM Sans via Google Fonts
- No external UI or chart libraries
- Self-contained responsive CSS injected via `useEffect`

## Local development

```bash
npm install
npm run dev
```

Runs at <http://localhost:5173>.

## Build

```bash
npm run build
```

Outputs to `/dist`.

## Deploy to Vercel

Push the repo to GitHub, import in Vercel. The Vite preset is auto-detected.

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

The `vercel.json` adds security headers and enforces `noindex` at the edge.

## Editing content

All copy lives in `src/App.jsx`. Clear comment dividers separate each section. Key arrays to edit:

- **Momentum stats** — the `stats` array inside `Momentum`
- **Beyond CHC+ blocks** — the `items` array inside `WiderPicture`
- **Two partnership options** — the `referral` and `codelivery` objects inside `PartnershipOptions`
- **Principles** — the `items` array inside `Principles`
- **Next steps** — the `steps` array inside `NextSteps`

## Responsive behaviour

- **Desktop (>900px)** — two-column Why Partners, two-column Options panel, full nav visible
- **Tablet (640–900px)** — grids collapse to single column, nav link list hides (brand stays)
- **Mobile (<640px)** — hero CTAs become full-width stacked buttons, type sizes reduce, card padding tightens, option lift/commitment row stacks

Responsive rules inject automatically on mount via a `<style data-chcp-responsive>` block. Nothing to configure.

## Typography

- Base font size: `112.5%` (18px) — matches the rest of the suite
- Display: Dosis 700–800
- Body: Dosis 400–500, with DM Sans as fallback

## Licence

© Outcomes Matter Consulting Ltd 2026. Plus Innovations™, EHCP+ Innovations™ and CHC+ Innovations™ are trademarks of Outcomes Matter Consulting Ltd. Company No. 11653655. Confidential.
