# portfolio
Engineering-led portfolio for Emmanuel Mmesoma Amobi.

The site is a single-page static web app with hash sections for Home, About, Experience, Services and Contact. Booking and contact submissions are stored in Firebase Firestore. The authenticated CRM is available at `crm.html`.

## Directory structure

- `assets/images/` - logos and portraits
- `assets/docs/` - downloadable CV and documents
- `assets/js/` - shared frontend modules (`microsite-booking.js`, `cv-matcher.js`)
- `assets/media/` - gallery, project and slide assets
- `jobs/` - dedicated engineering Jobs page with live Indeed/LinkedIn search links and local CV matcher
- `niche/` - focused freelance portfolio pages
- `crm.html` - Firebase-backed booking, partner and job listing management
- `firebase.json`, `firestore.rules`, `firestore.indexes.json` - Firebase configuration

## Booking and payments

Bookings and contact requests are stored in Firestore collections `service_inquiries` and `lead_messages`. Public submissions are tracked with source, currency, engagement, estimate and checkout method. The WhatsApp checkout opens a pre-filled conversation with `08109006065`; no card payment is collected until a payment gateway is configured. Payment status can be updated in the CRM.

## CRM access

`emmanuel.amobi03@gmail.com` is the super admin. The owner can authorize existing Firebase Auth users as managers from the Team Access tab. Managers can synchronize, search, update and export records. Only the super admin can delete records or change team authorization.

## Security deployment requirements

- Enable Firebase App Check for the portfolio origin before enforcing App Check in Firestore rules.
- Use reCAPTCHA Enterprise or reCAPTCHA v3 as the App Check provider.
- Move public form writes through a validated Cloud Function or add App Check enforcement to unauthenticated Firestore writes.
- Keep audit-log writes server-validated and do not expose manager credentials or service-account keys in browser code.

## Partner and portfolio sections

The homepage freelance section links to the consulting, graphic design, video editing and tutoring microsites. Specialized niche imagery is organized under `assets/niche/`. Partners are public homepage cards stored in the `partners` Firestore collection and managed from the CRM Partners tab. Managers can add or hide partners; only the super admin can delete partners.

## Jobs page and CRM listings

The dedicated `/jobs` page (`jobs/index.html`) provides:

- Direct, live search links for Indeed (`ng`, global `.com`, UK `.co.uk`, Canada `.ca`) and LinkedIn with role presets (no scraping).
- A local browser-side CV suitability matcher (`assets/js/cv-matcher.js`) grounded in `assets/docs/EMMANUEL AMOBI - 2026 New CV.pdf`, scoring matched CV themes and flagging requirements not explicitly listed on the CV (such as AutoCAD, PLC/SCADA, COREN, PMP, NEBOSH, postgraduate degrees, or 5+ years experience).
- CRM-managed curated job listings loaded from the Firestore `jobs` collection (`active == true`). Managers can add, edit, search, and hide/show jobs from the CRM Jobs tab; only the super admin can delete listings. Deploy updated `firestore.rules` after changing rules.
