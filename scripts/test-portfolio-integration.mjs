import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const files = [
  ["index.html", "homepage"],
  ["crm.html", "CRM"],
  ["jobs/index.html", "Jobs page"]
];

for (const [path, label] of files) {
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
assert.ok(home.includes("Mar 2026 – Aug 2026"));
assert.ok(home.includes("Bestfit Building Tech (BlueSky Roofing)"));
assert.ok(home.includes("Dec 2025 – Mar 2026"));
assert.ok(home.includes("Sep 2022 – Aug 2024"));
assert.ok(home.includes("Jan 2023 – Jul 2024"));
assert.ok(home.includes("TobyBrown Services"));
assert.ok(!home.includes("Independent Cluster Supervisor"));
assert.ok(!home.includes("Mathematics Teacher"));

const crm = readFileSync("crm.html", "utf8");
assert.ok(crm.includes('id="google-login-btn"'));
assert.ok(crm.includes("GoogleAuthProvider"));
assert.ok(crm.includes("signInWithPopup"));
assert.ok(crm.includes("signInWithRedirect"));

const jobs = readFileSync("jobs/index.html", "utf8");
assert.ok(jobs.includes('id="cv-file"'));
assert.ok(jobs.includes('id="cv-text"'));
assert.ok(jobs.includes("analyzeCvText"));

console.log("Portfolio integration checks passed: inline modules, Google login, CV analyser, experience slider and MBTECH preview.");
