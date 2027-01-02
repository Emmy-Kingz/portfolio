# Website performance and milestones

Emmanuel Amobi and MBTECH NG · Lagos · 2 January 2027

[Download the PDF](website-review-2027-01-02.pdf)

## Portfolio performance

**96.7%** less image data for the smaller portrait and preview pair

### What changed

The About portrait and MBTECH project image originally totalled 3.79 MiB. The new WebP pair totals 129 KiB at smaller sizes and 409 KiB at higher resolution. The larger pair still saves 89.5%. The navigation avatar drops from 59 KiB to 6 KiB.

### Why these assets mattered

At a 1,363 px browser width the original 1,920 px portrait displayed at 448 px. The 2,528 px project image displayed at 596 px. The browser now chooses 480 or 960 px for the portrait and 640 or 1,280 px for the refreshed project preview. The preview remains lazy-loaded.

### Navigation review

Home, About, Projects, Jobs and the public profile screen opened without horizontal overflow. Jobs linked to Connect and offered external searches when no curated roles were listed. Private candidate profiles were outside this review.

### Next improvement

Compile Tailwind into a static stylesheet to reduce browser work. Measure three cold mobile loads before and after. These size comparisons use file bytes. They do not measure loading time.

[Portfolio](https://portfolio.mbtech.com.ng/)  /  [Selected work](https://portfolio.mbtech.com.ng/#projects)  /  [Jobs workspace](https://portfolio.mbtech.com.ng/jobs/)

## MBTECH NG performance

**300 / 300** mobile checks passed in Chromium and WebKit

### Public website

The standard Home, Academy, Store, Info, Solar and Connect views rendered. Store, Solar and Connect also opened in Lite mode. Both the Home service card and Store header led directly to the Solar quotation form.

### Production build checks

The deployment passed 18 accessibility smoke checks, 13 SEO checks, 32 Firestore security cases and 6 Paystack webhook emulator checks. The emulator tests did not involve a live charge. Production and the published branch matched release fbcbb14.

### JavaScript budget

Initial public JavaScript measured 751.5 KiB before compression and 226.7 KiB with gzip. The build passed its size budget. Check loading on a mid-range phone before splitting more code. No field Core Web Vitals or Lighthouse score was collected.

### Enquiries and measurement

Both labelled test submissions reached their success screens after the database write. The Solar quote saves before optional WhatsApp follow-up. The Connect test did not opt in to marketing.

### Advertising readiness

Meta showed Lead activity for both destinations. Two browser events and two API events appeared for two tests. Meta was still processing deduplication. Do not count four independent enquiries. Confirm one counted conversion per saved request before relying on campaign metrics.

[Solar](https://mbtech.com.ng/#solar)  /  [Connect](https://mbtech.com.ng/#connect)  /  [Build checks](https://github.com/Emmy-Kingz/mbtech.ng/actions/runs/53224080439)

## Project milestones

**2 sites** one public journey from selected work to services

### 28 December 2026   /   Access and checkout

The portfolio added stronger CRM owner checks and a fallback for Google sign-in. MBTECH added webhook tests using the Firebase emulator and staged its payment verification work.

### 1 January 2027   /   Portfolio and Jobs

The portfolio gained custom-domain metadata, updated work samples and candidate profile improvements. Public reads for active roles were separated from owner administration. The Jobs workspace now links to MBTECH Connect.

### 1 January 2027   /   CRM and Lite mode

MBTECH added consent-gated Brevo sync code and Tag Manager controls. Mobile navigation and Lite mode text highlights received fixes. Historical contact imports and live email delivery were not verified in this review.

### 2 January 2027   /   Solar and Connect

The standalone quote page collects service type, Lagos area, appliances, backup needs and contact details. The Solar draft uses a recent installation Reel. Both campaign drafts use the standard Lead event. Unsupported Solar placements were excluded.

### 2 January 2027   /   Portfolio release

The refreshed MBTECH preview uses a live homepage capture. Responsive WebP variants reduce image weight while retaining the original files. The project card links to this report.

### Next review

Verify conversion counts against consented test submissions. Then compare qualified enquiries and cost per qualified enquiry by campaign. Keep individual contact details out of public reporting.

[Portfolio history](https://github.com/Emmy-Kingz/portfolio/commits/main/)  /  [MBTECH history](https://github.com/Emmy-Kingz/mbtech.ng/commits/main/)  /  [Solar release](https://github.com/Emmy-Kingz/mbtech.ng/pull/19)
