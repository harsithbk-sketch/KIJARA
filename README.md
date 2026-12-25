# KIJARA – The Official Ecosystem

**LEARN • BUILD • TRAVEL • GROW**

A modern, luxury Art Deco startup ecosystem website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Zod**.

Positioned honestly as an emerging multi-business startup ecosystem—zero fabricated testimonials, awards, statistics, client logos, or launched-offering claims. Planned initiatives are clearly labeled **Coming Soon** or **In Planning**.

---

## Brand Palette

- **Deep Charcoal Black:** `#100F0D`
- **Dark Luxury Black:** `#191714`
- **Primary Gold:** `#C8A45B`
- **Highlight Gold:** `#F0D99B`
- **Ivory:** `#F3EAD6`

---

## Pages

1. `/` — Home (Hero, Three Divisions, Vision, Mission, Ecosystem Hub, What We Do, Why KIJARA, Contact & Collaboration Form)
2. `/about` — About KIJARA
3. `/ecosystem` — Our Ecosystem (Architecture hub & phased expansion roadmap)
4. `/technology` — KIJARA Technology (`@kijara.technology` — Education & Workshops)
5. `/tech-services` — KIJARA Tech Services (`@kijara.techservices` — Products, Agency & Digital Marketing)
6. `/experiences` — KIJARA Experiences (`@kijara.experiences` — Events & Curated Trips)
7. `/contact` — Contact & Collaboration Enquiries + Official Instagram Channels

---

## Editing Brand Content

All core copy, contact placeholders, social links, division focus areas, and roadmap phases live in one clean file:

- [`src/lib/content.ts`](./src/lib/content.ts)

Update text or change `"Coming Soon"` labels as each division launches its first offerings.

---

## Contact & Enquiry Handling

- Endpoint: `POST /api/enquiries` ([`src/app/api/enquiries/route.ts`](./src/app/api/enquiries/route.ts))
- Includes **Zod validation**, **honeypot anti-spam field**, **basic per-IP rate limiting**, and atomic JSON persistence (`data/enquiries.json`).
- Easy to wire to Resend, Formspree, SMTP, or Supabase in production by updating `saveEnquiry()`.

---

## Running Locally

```bash
npm install
npm run dev
```

*(On Windows PowerShell where script execution policy blocks `npm.ps1`, run `npm.cmd run dev`.)*

Open [http://localhost:3000](http://localhost:3000).
