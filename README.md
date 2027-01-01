# Emmanuel Amobi portfolio

Engineering-led portfolio for Emmanuel Mmesoma Amobi, Electrical and Electronics Engineer, digital strategist and multimedia professional based in Lagos, Nigeria.

Production site: https://emmy-kingz.github.io/portfolio/

## Public profile and discoverability

- Homepage: `index.html` â€” overview, selected experience, services and projects.
- Full professional biography: `about/index.html` â€” crawlable biography, CV-verified chronology, capabilities, education and project list.
- Public Jobs workspace: `jobs/index.html` â€” job-search links, a general CV keyword analyser, and a local role-fit utility.
- `robots.txt` is included in the project output as a crawler reference; `sitemap.xml` lists the homepage, About page, Jobs page and four public service landing pages.
- `llms.txt` provides a concise machine-readable guide to the public professional facts and canonical sources.
- The homepage and About page include Person/ProfilePage/ItemList structured data, canonical URLs and social preview metadata.

**GitHub Pages URL note:** this repository is published as a project site under `https://emmy-kingz.github.io/portfolio/`. Google reads the authoritative robots file only from the host root (`https://emmy-kingz.github.io/robots.txt`), not from a project subdirectory. This repository cannot control that host-root file on its own. Pages remain crawlable by default, and the page-level `noindex` directives protect the CRM and candidate portal from search listings. To control host-wide crawler rules, publish the root robots file from a separate `emmy-kingz.github.io` Pages repository or use a custom domain with this site at the domain root.

Crawling permission and structured data improve machine discoverability, but they do not guarantee indexing, citations, or inclusion in AI answers. Submit `https://emmy-kingz.github.io/portfolio/sitemap.xml` in Google Search Console after deployment and monitor its indexing report.

## Candidate Jobs workspace

Candidates use `/jobs/` and `/jobs/profile.html`. The candidate portal is separate from the owner-only CRM and is marked `noindex,nofollow`. The avatar menu groups candidate profile and public portfolio links; only the verified owner sees the CRM link.

Candidate flow:
1. Candidates create an account or sign in with Firebase Email/Password or Google.
2. They can fill their profile: name, contact details, location, target roles, skills, professional links and career summary.
3. An explicit consent checkbox is required before the profile can be saved and activity sync enabled.
4. The original CV file and raw CV text stay in the candidate's browser. The general CV analyser may sync only the selected keyword summary, role suggestions and search phrases to the candidate's Firebase profile.
5. With consent enabled, opening Indeed/LinkedIn job searches from the Jobs page adds a job-search activity record. Candidates can manually add application updates in their profile page.
6. The profile page shows a private activity timeline for CV analyses and application history. Jobs reads only the signed-in account's profile and uses that person's roles and skills for local fit estimates, instead of using Emmanuel's CV as a shared baseline.

This is an activity tracker and consultation lead workflow; it does not submit job applications to employers, scrape job-board content, or upload CV files.

## CRM â€” administrator only

The CRM is `/crm.html` and is marked `noindex,nofollow,noarchive`. The CRM admits only the verified Firebase account for `emmanuel.amobi03@gmail.com`. Unverified email/password sessions are rejected; use the verified Google account or verify the owner email first. Manager access has been removed. Candidate sign-in does not grant CRM access. The Firestore rules in this repository also make the owner the only administrator for bookings, leads, partners, curated jobs, candidate records and consultation notes.

The CRM includes a **Job Seekers** tab with:
- Searchable candidate list with contact information, target roles, skills and activity counts.
- Candidate detail view with submitted profile fields, CV keyword summaries, LinkedIn/portfolio links and chronological activity timeline.
- Private consultation notes, relationship stage and follow-up date.
- Candidate data export is not enabled by default; records are read directly from Firestore within the owner-only CRM.

## Firebase configuration and required deployment

The website uses Firebase project `emmy-kingz`. The client config contains only the public Firebase web-app configuration; do not add service-account keys or privileged secrets to the repository. Every page that initializes Firebase must use the complete current web-app config from Firebase Console; do not mix app IDs, sender IDs or keys between projects.

**Important: publishing the GitHub Pages website does not publish Firestore rules or Authentication provider settings.** Before candidate syncing can work:

1. In Firebase Console â†’ Authentication â†’ Sign-in method, enable **Email/Password** and **Google**.
2. In Firebase Console â†’ Authentication â†’ Settings â†’ Authorized domains, ensure `emmy-kingz.github.io` and any custom domain are listed. A domain such as `portfolio.mbtech.com.ng` also needs DNS and GitHub Pages setup. Changing the URL alone does not fix an incorrect owner email, unverified account or disabled sign-in provider.
3. Publish the updated `firestore.rules` from this repository in Firebase Console â†’ Firestore Database â†’ Rules, or deploy it locally with `firebase deploy --only firestore:rules` after selecting the correct Firebase project.
4. Test with a candidate account: the candidate should read/write only their own profile and activity. The owner account should see all candidate records and notes in CRM. A non-owner must be denied CRM access.

Do not announce candidate syncing as live until the new Firestore rules have been published to the Firebase project. The GitHub Pages workflow cannot publish Firebase security rules without a separate Firebase deployment credential, which is intentionally not stored in this repository.

### Security notes

- Firestore candidate profile and activity records require Firebase Authentication.
- CRM owner privileges require both the exact owner email and Firebase's verified-email token claim; the frontend check is only a usability layer and Firestore rules enforce the restriction.
- Candidate activity creation requires an existing profile with consent set to true.
- A candidate may read only their own profile and activity. Candidate notes are owner-only.
- Admin access to candidate records and CRM collections is enforced in Firestore rules, not only by hiding UI elements.
- Public contact and booking forms retain anonymous create access with strict field allow-lists, length/type validation, server timestamps, and browser-side honeypot/minimum-time/cooldown checks. For stronger bot protection, enable Firebase App Check for the deployed domains and move public writes behind a validated Cloud Function if abuse continues.
- Candidate data is personal information. Keep consultation notes relevant, minimise what is stored, and honour deletion requests.
- Firebase browser API keys are public client identifiers, not service-account credentials. If GitHub Secret Scanning flags one, rotate it in Google Cloud Console, restrict the replacement to the deployed site referrers and required APIs, update every client config, then disable the old key. Never commit service-account JSON, private keys or Admin SDK credentials.

## Booking and contact workflows

Bookings and contact requests are stored in Firestore collections `service_inquiries` and `lead_messages`. Public submissions are tracked with source, currency, engagement, estimate and checkout method. The WhatsApp checkout opens a pre-filled conversation with `08109006065`; no card payment is collected on this page.

## Directory structure

- `about/` â€” structured public professional profile.
- `assets/images/` â€” logos and portraits.
- `assets/docs/` â€” public CV and documents.
- `assets/js/` â€” browser-side CV analysis and matching modules.
- `assets/media/` â€” gallery, project and slide assets.
- `jobs/` â€” public Jobs workspace and private candidate profile page.
- `niche/` â€” focused freelance portfolio pages.
- `crm.html` â€” owner-only CRM interface.
- `firestore.rules`, `firebase.json`, `firestore.indexes.json` â€” Firebase configuration.

## Automated checks

GitHub Actions runs Node 22 tests for the CV keyword analyser and page integration/module syntax. The Pages workflow runs those checks before building and publishing the static site.