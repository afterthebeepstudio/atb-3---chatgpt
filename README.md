# After the Beep Studio + Hou Yat

Unified Next.js App Router site for [afterthebeepstudio.ca](https://afterthebeepstudio.ca).

- `/` — After the Beep Studio: one bespoke white retro video phone for weddings, brand activations, and celebrations across Toronto and the GTA.
- `/houyat` — Hou Yat 好日: GTA Cantonese and multicultural wedding directory, plus the retro Hong Kong tear-off auspicious date finder at `/houyat/dates`.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

`DATABASE_URL` is optional. Inquiry, quote, claim, booking-report, and newsletter submissions send through Resend when `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are set. Couple sessions use a signed httpOnly cookie when Postgres is absent. Vendor outbound clicks go through `/go/<vendor-slug>` (also `/houyat/go/<vendor-slug>`). When Postgres is configured, clicks are stored in `vendor_clicks`; otherwise each click is written to the server log and the 7-day attribution cookie is still set.

Shortlist one-click inquiry is gated by the couple email, wedding date, and guest count already saved in that session. A unique `HY-XXXX` code is issued only after a successful inquiry. Without Postgres, the owner notification email is the lasting inquiry record: timestamp, couple contact, selected vendors, code, and any Day 2 attribution cookie. Server logs keep the code, vendors, and attribution, and omit personal contact details. Set `HOUYAT_MOCK_EMAIL=1` to record those emails locally without calling Resend.

## Production

```bash
env -u DATABASE_URL npm run build
npm start
```

Database migrations run after `next build` only when `DATABASE_URL` is set.
