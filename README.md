# RefloDx website

Marketing site for RefloDx and SondeFlux™. Next.js (App Router) with Tailwind CSS, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

- `lib/site.ts` holds shared content: navigation, team, patents, supporters, FAQs, contact details.
- Each page lives in `app/<page>/page.tsx`.
- Photos are in `public/photos` (free stock from Pexels). Logos are in `public/brand`.

## Contact and signup forms

Forms send email through [Resend](https://resend.com). Set these in Vercel:

- `RESEND_API_KEY` (required)
- `CONTACT_TO` (optional, defaults to info@reflodx.com)
- `CONTACT_FROM` (optional, must be on a domain verified in Resend)

Without a key the forms ask visitors to email directly.

## Before launch

- Replace the draft Privacy and Terms pages with counsel-approved text.
- Have a clinical advisor review the comparison table in `components/sections.tsx`.
