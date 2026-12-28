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

- Sign in with either email/password or Google. A first Google sign-in creates a Firebase Authentication account automatically.
- Google authentication does not grant CRM permissions by itself. The owner email remains the super admin; all other users need an active `crm_users/{email}` authorization record.
- Enable Google in Firebase Console → Authentication → Sign-in method, and add the portfolio host (for example, `emmy-kingz.github.io`) plus any custom domain to Authorized domains.

`emmanuel.amobi03@gmail.com` is the super admin. The owner can authorize existing Firebase Auth users as managers from the Team Access tab. Managers can synchronize, search, update and export records. Only the super admin can delete records or change team authorization.

## Security deployment requirements

- Enable Firebase App Check for the portfolio origin before enforcing App Check in Firestore rules.
- Use reCAPTCHA Enterprise or reCAPTCHA v3 as the App Check provider.
- Move public form writes through a validated Cloud Function or add App Check enforcement to unauthenticated Firestore writes.
- Keep audit-log writes server-validated and do not expose manager credentials or service-account keys in browser code.

## Partner and portfolio sections

The homepage freelance section links to the consulting, graphic design, video editing and tutoring microsites. Specialized niche imagery is organized under `assets/niche/`. Partners are public homepage cards stored in the `partners` Firestore collection and managed from the CRM Partners tab. Managers can add or hide partners; only the super admin can delete partners.

## Jobs page and CRM listings

The public Jobs page also includes a general CV keyword analyser. Visitors can upload a text-based PDF, DOCX or TXT file, or paste CV text. Parsing and keyword extraction happen in the browser; the CV is not sent to Firestore or another application server. The analyser suggests skill clusters, possible role directions and editable search phrases for LinkedIn and Indeed. Scanned/image-only PDFs need pasted text because no OCR is performed.

The dedicated `/jobs` page (`jobs/index.html`) provides:

- Direct, live search links for Indeed (`ng`, global `.com`, UK `.co.uk`, Canada `.ca`) and LinkedIn with role presets (no scraping).
- A local browser-side CV suitability matcher (`assets/js/cv-matcher.js`) grounded in `assets/docs/EMMANUEL AMOBI - 2026 New CV.pdf`, scoring matched CV themes and flagging requirements not explicitly listed on the CV (such as AutoCAD, PLC/SCADA, COREN, PMP, NEBOSH, postgraduate degrees, or 5+ years experience).
- CRM-managed curated job listings loaded from the Firestore `jobs` collection (`active == true`). Managers can add, edit, search, and hide/show jobs from the CRM Jobs tab; only the super admin can delete listings. Deploy updated `firestore.rules` after changing rules.
