# Jayalaxmi Aripina — Simple Website Content & Launch Guide

Every word, link, award, engagement, press article, and photograph slot on this website lives in **one single file**:

`src/data/site.ts`

You never need to edit page layouts or components to update content.

---

## 1. Replacing Placeholder Photographs (Takes ~5 Minutes)

1. Save approved high-resolution photos inside `/public/images/` (e.g., `/public/images/hero-portrait.jpg`).
2. Open `src/data/site.ts`.
3. Change `src: null` to `src: "/images/hero-portrait.jpg"` for any plate:
   - `SITE.heroPlate` — Homepage hero portrait (`3:4` vertical recommended)
   - `SITE.aboutPlate` — About / My Journey portrait (`3:4` vertical)
   - `WORK_PILLARS[i].plate` — Five pillar photographs on the My Work page
   - `GALLERY_ITEMS[i].plate` — Eleven gallery slots across 5 categories
4. Next.js automatically optimises images (WebP/AVIF, responsive sizes, lazy loading).

---

## 2. Connecting the Contact Form to Jayalaxmi’s Inbox (No Backend Needed)

The simplest zero-maintenance setup is **Formspree** or **Web3Forms** (free tier):

1. Create a form endpoint pointing to Jayalaxmi’s confirmed professional email.
2. Copy `.env.example` to `.env.local` (or add the variable in Vercel Project Settings → Environment Variables):
   ```env
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/yourFormId
   NEXT_PUBLIC_SITE_URL=https://jayalaxmiaripina.com
   ```
3. In `src/data/site.ts`, update:
   ```ts
   email: "contact@jayalaxmiaripina.com",
   ```
   (Until then, the form safely runs in preview validation mode and never shows a broken state.)

---

## 3. Adding Awards, Engagements, or Press Features

- **Awards:** Add an object to `AWARDS` in `src/data/site.ts`.
- **Speaking / Engagements:** Add an object to `ENGAGEMENTS` (`roleType`: `"speaker" | "panelist" | "participant" | "presenter" | "guest" | "diplomatic"`).
  > Keep **All India Waste Pickers Alliance (July 2024)** marked strictly as `Participant · Attendance Only`.
- **Media & Press:** Add an object to `MEDIA_ITEMS` (`type`: `"Press" | "Video"`).
- **Gallery:** Add an object to `GALLERY_ITEMS`.

---

## 4. Pre-Launch Approval Checklist (From the Content Brief)

Before switching on the custom domain (`jayalaxmiaripina.com` or `.in`), confirm with Jayalaxmi:

- [ ] Final approval of personal-history wording in `LONG_BIO_PARAGRAPHS` and `SHORT_BIO`
- [ ] Exact formal title for the ISDM qualification (completed October 2025)
- [ ] Whether to add “first Indian recipient” phrasing on *Young Trustbuilder of the Year 2026* (verify against certificate/organiser)
- [ ] Official British Deputy High Commission wording for 2024 and 2022 `#DayOfTheGirl` entries
- [ ] Exact tenure wording for Hyderabad City Children’s Parliament (2019 onward) and Provisional/World Children’s Parliament (2022)
- [ ] Dates/links verification for WeEnable Orientation (WE Hub) and Nizam College Chief Guest (Aug 2024)
- [ ] Confirm Section 5 metrics (30+ mentored, 1.5 lakh stationery materials, 30 slum-based parliaments)
- [ ] Supply final professional email address (never publish private phone number or home address)
- [ ] Approve homepage mock-up & swap in real high-resolution photographs
