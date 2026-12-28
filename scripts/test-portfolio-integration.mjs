import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const moduleFiles = [
  ["index.html", "homepage"],
  ["crm.html", "CRM"],
  ["jobs/index.html", "Jobs page"],
  ["jobs/profile.html", "Candidate profile"]
];

for (const [path, label] of moduleFiles) {
  const html = readFileSync(path, "utf8");
  const match = html.match(/<script type="module">([\s\S]*?)<\/script>/i);
  assert.ok(match, label + " should contain its module script");
  const checked = spawnSync(process.execPath, ["--check", "--input-type=module"], {
    input: match[1],
    encoding: "utf8"
  });
  assert.equal(checked.status, 0, label + " module script should parse: " + checked.stderr);
}

const home = readFileSync("index.html", "utf8");
assert.ok(home.includes('id="experience-slider"'));
assert.ok(home.includes('data-experience-slide="1"'));
assert.ok(home.includes('id="projects"'));
assert.ok(home.includes('data-src="https://mbtech.com.ng/?lite=1"'));
assert.ok(home.includes('href="about/"'));
assert.ok(home.includes('href="jobs/profile.html"'));
assert.ok(!home.includes('href="crm.html"'));
assert.ok(home.includes('max-image-preview:large'));

assert.ok(home.includes("Mar 2026 – Aug 2026"));
assert.ok(home.includes("Bestfit Building Tech (BlueSky Roofing)"));
assert.ok(home.includes("Dec 2025 – Mar 2026"));
assert.ok(home.includes("Sep 2022 – Aug 2024"));
assert.ok(home.includes("Jan 2023 – Jul 2024"));
assert.ok(home.includes("TobyBrown Services"));
assert.ok(!home.includes("Independent Cluster Supervisor"));
assert.ok(!home.includes("Mathematics Teacher"));

const about = readFileSync("about/index.html", "utf8");
assert.ok(about.includes('rel="canonical"'));
assert.ok(about.includes('"@type":"ProfilePage"'));
assert.ok(about.includes('"@type":"Person"'));
assert.ok(about.includes('"@type":"ItemList"'));
assert.ok(about.includes("Havilah Solar Systems"));
assert.ok(about.includes("SLC 2026 brochure generator"));
for (const match of about.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
  assert.doesNotThrow(() => JSON.parse(match[1]), "About page structured data should be valid JSON");
}

const crm = readFileSync("crm.html", "utf8");
assert.ok(crm.includes('name="robots" content="noindex,nofollow,noarchive"'));
assert.ok(crm.includes('id="google-login-btn"'));
assert.ok(crm.includes("GoogleAuthProvider"));
assert.ok(crm.includes("signInWithPopup"));
assert.ok(crm.includes('id="candidates-tab"'));
assert.ok(crm.includes('id="candidates-content"'));
assert.ok(crm.includes("candidate_profiles"));
assert.ok(crm.includes("candidate_activity"));
assert.ok(crm.includes("candidate_notes"));
assert.ok(crm.includes("consultationNotes"));
assert.ok(crm.includes("const isOwnerEmail = email === 'emmanuel.amobi03@gmail.com';"));
assert.ok(crm.includes("currentRole = isOwnerEmail && user.emailVerified === true ? 'owner' : null;"));
assert.ok(crm.includes("Verify the owner email address before accessing the CRM"));

const jobs = readFileSync("jobs/index.html", "utf8");
assert.ok(jobs.includes('id="cv-file"'));
assert.ok(jobs.includes('id="cv-text"'));
assert.ok(jobs.includes("analyzeCvText"));
assert.ok(jobs.includes("getAuth(app)"));
assert.ok(jobs.includes("candidate_activity"));
assert.ok(jobs.includes("candidate_profiles"));
assert.ok(jobs.includes("trackJobSearch"));
assert.ok(jobs.includes("cvSkills"));
assert.ok(jobs.includes("Your CV file and raw text are never uploaded"));

const candidate = readFileSync("jobs/profile.html", "utf8");
assert.ok(candidate.includes('name="robots" content="noindex,nofollow,noarchive"'));
assert.ok(candidate.includes("createUserWithEmailAndPassword"));
assert.ok(candidate.includes("signInWithEmailAndPassword"));
assert.ok(candidate.includes("GoogleAuthProvider"));
assert.ok(candidate.includes('id="candidate-consent"'));
assert.ok(candidate.includes("candidate_profiles"));
assert.ok(candidate.includes("candidate_activity"));
assert.ok(candidate.includes("application_update"));
assert.ok(candidate.includes("savedProfile?.consent === true ? savedProfile.consentAt : serverTimestamp()"));

const rules = readFileSync("firestore.rules", "utf8").replace(/\r\n/g, "\n");
assert.ok(rules.includes("function canManage() {\n      return isOwner();"));
assert.ok(rules.includes("match /candidate_profiles/{uid}"));
assert.ok(rules.includes("match /candidate_activity/{activityId}"));
assert.ok(rules.includes("match /candidate_notes/{uid}"));
assert.ok(rules.includes("request.auth.token.email_verified == true"));
assert.ok(rules.includes("affectedKeys().hasAny(['consent'])"));
assert.ok(rules.includes("request.resource.data.consentAt == request.time"));
assert.ok(rules.includes("allow read: if isOwner();"));

const robots = readFileSync("robots.txt", "utf8");
assert.ok(robots.includes("User-agent: GPTBot"));
assert.ok(robots.includes("User-agent: OAI-SearchBot"));
assert.ok(robots.includes("User-agent: Googlebot"));
assert.ok(robots.includes("Sitemap: https://emmy-kingz.github.io/portfolio/sitemap.xml"));
const sitemap = readFileSync("sitemap.xml", "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)]
  .map(match => {
    try {
      return new URL(match[1].trim());
    } catch {
      return null;
    }
  })
  .filter(Boolean);
const isPortfolioUrl = (url, pathname) =>
  url.protocol === "https:" &&
  url.hostname === "emmy-kingz.github.io" &&
  url.pathname === pathname;
assert.ok(sitemapUrls.some(url => isPortfolioUrl(url, "/portfolio/about/")));
assert.ok(sitemapUrls.some(url => isPortfolioUrl(url, "/portfolio/jobs/")));
assert.ok(!sitemapUrls.some(url => isPortfolioUrl(url, "/portfolio/jobs/profile.html")));
const nichePages = [
  ["niche/consult/index.html", "/portfolio/niche/consult/"],
  ["niche/graph-edit/index.html", "/portfolio/niche/graph-edit/"],
  ["niche/tutor/index.html", "/portfolio/niche/tutor/"],
  ["niche/video-edit/index.html", "/portfolio/niche/video-edit/"]
];
for (const [path, pathname] of nichePages) {
  const niche = readFileSync(path, "utf8");
  assert.ok(niche.includes('name="robots" content="index,follow,max-image-preview:large"'), path + " should be crawlable");
  assert.ok(niche.includes('rel="canonical"'), path + " should declare a canonical URL");
  assert.ok(sitemapUrls.some(url => isPortfolioUrl(url, pathname)), path + " should appear in the sitemap");
}
const llms = readFileSync("llms.txt", "utf8");
assert.ok(llms.includes("Emmanuel Mmesoma Amobi"));
assert.ok(llms.includes("Havilah Solar Systems"));
assert.ok(llms.includes("Africa Revenue Summit"));

assert.ok(existsSync("jobs/profile.html"));
console.log("Portfolio integration checks passed: SEO profile, crawler files, candidate portal, private CRM, Firestore access controls and inline modules.");
