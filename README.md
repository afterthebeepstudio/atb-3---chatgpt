# After the Beep Studio + Hou Yat

Unified Next.js App Router site for [afterthebeepstudio.ca](https://afterthebeepstudio.ca).

- `/` — After the Beep Studio: one bespoke white retro video phone for weddings, brand activations, and celebrations across Toronto and the GTA.
- `/houyat` — Hou Yat 好日: GTA Cantonese and multicultural wedding directory, plus the retro Hong Kong tear-off auspicious date finder at `/houyat/dates`.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

`DATABASE_URL` is optional. Inquiry, quote, claim, booking-report, and newsletter submissions send through Resend when `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are set. Couple sessions use a signed httpOnly cookie when Postgres is absent.

## Production

```bash
env -u DATABASE_URL npm run build
npm start
```

Database migrations run after `next build` only when `DATABASE_URL` is set.
