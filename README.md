# portfolio
Engineering-led portfolio for Emmanuel Mmesoma Amobi.

The site is a single-page static web app with hash sections for Home, About, Experience, Services and Contact. Booking and contact submissions are stored in Firebase Firestore. The authenticated CRM is available at `crm.html`.

## Directory structure

- `assets/images/` - logos and portraits
- `assets/docs/` - downloadable CV and documents
- `assets/media/` - gallery, project and slide assets
- `niche/` - focused freelance portfolio pages
- `affiliate/` - affiliate and client showcase pages
- `crm.html` - Firebase-backed booking management
- `firebase.json`, `firestore.rules`, `firestore.indexes.json` - Firebase configuration

## Booking and payments

Bookings and contact requests are stored in Firestore collections `service_inquiries` and `lead_messages`. Public submissions are tracked with source, currency, engagement, estimate and checkout method. The WhatsApp checkout opens a pre-filled conversation with `08109006065`; no card payment is collected until a payment gateway is configured. Payment status can be updated in the CRM.

## CRM access

`emmanuel.amobi03@gmail.com` is the super admin. The owner can authorize existing Firebase Auth users as managers from the Team Access tab. Managers can synchronize, search, update and export records. Only the super admin can delete records or change team authorization.

## Partner and portfolio sections

The homepage freelance section links to the consulting, graphic design, video editing and tutoring microsites. Specialized niche imagery is organized under `assets/niche/`. Partners are public homepage cards stored in the `partners` Firestore collection and managed from the CRM Partners tab. Managers can add or hide partners; only the super admin can delete partners.
