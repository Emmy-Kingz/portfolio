/**
 * Local CV suitability matcher and safe job-board search URL builder.
 * Grounded in Emmanuel Mmesoma Amobi's 2026 CV.
 * Runs completely client-side with zero scraping or external API calls.
 */

export const CV_SKILLS = [
  {
    id: "solar-pv",
    label: "Solar PV installation & maintenance",
    category: "core",
    weight: 12,
    patterns: [/\bsolar\s*pv\b/i, /\bphotovoltaic\b/i, /\bsolar\s+(?:panel|array|system|energy|engineer|installation|power)\b/i]
  },
  {
    id: "inverter-battery",
    label: "Inverter & battery storage systems",
    category: "core",
    weight: 12,
    patterns: [/\binverter(?:s)?\b/i, /\bbattery\s+(?:bank|storage|backup|system)s?\b/i, /\bkva\b/i, /\bkwh\b/i, /\benergy\s+storage\b/i]
  },
  {
    id: "electrical-install",
    label: "Electrical installation & maintenance",
    category: "core",
    weight: 12,
    patterns: [/\belectrical\s+(?:installation|maintenance|wiring|systems?|engineer(?:ing)?|technician|works?)\b/i, /\belectrician\b/i, /\bpower\s+distribution\b/i]
  },
  {
    id: "transformer",
    label: "Distribution transformer testing & maintenance",
    category: "core",
    weight: 12,
    patterns: [/\btransformer(?:s)?\b/i, /\bsubstation(?:s)?\b/i, /\bswitchgear\b/i, /\bdistribution\s+network\b/i]
  },
  {
    id: "troubleshooting",
    label: "Fault diagnosis & troubleshooting",
    category: "core",
    weight: 12,
    patterns: [/\btroubleshoot(?:ing|er)?\b/i, /\bfault\s+(?:diagnosis|finding|detection|resolution)\b/i, /\bdiagnostic(?:s)?\b/i, /\bdowntime\b/i]
  },
  {
    id: "beng-eee",
    label: "B.Eng. Electrical & Electronics Engineering",
    category: "core",
    weight: 11,
    patterns: [/\bb\.?\s*eng\.?\b/i, /\belectrical\s*(?:&|and)\s*electronics?\b/i, /\bdegree\s+in\s+(?:electrical|engineering)\b/i, /\belectronics?\s+engineer(?:ing)?\b/i]
  },
  {
    id: "safety",
    label: "Safety compliance & workshop safety",
    category: "core",
    weight: 10,
    patterns: [/\bsafety\s+(?:compliance|standards?|protocols?|procedures?|management)\b/i, /\bhse\b/i, /\bworkshop\s+safety\b/i, /\bsafe\s+execution\b/i, /\bleak\s+check(?:s)?\b/i]
  },
  {
    id: "it-support",
    label: "IT & technical support",
    category: "core",
    weight: 11,
    patterns: [/\bit\s+support\b/i, /\btechnical\s+support\b/i, /\btech\s+support\b/i, /\bhelp\s*desk\b/i, /\bservice\s*desk\b/i, /\bsystem\s+support\b/i]
  },
  {
    id: "training",
    label: "Technical training & instructional delivery",
    category: "core",
    weight: 11,
    patterns: [/\btechnical\s+(?:training|instructor|tutor|teacher|education)\b/i, /\bbasic\s+electricity\b/i, /\bcomputer\s+studies\b/i, /\btraining\s+(?:sessions?|delivery|workshop)\b/i, /\binstructor\b/i]
  },
  {
    id: "project-site",
    label: "Project & site operations management",
    category: "core",
    weight: 10,
    patterns: [/\bproject\s+(?:management|manager|engineer|operations?|coordination|delivery)\b/i, /\bsite\s+(?:management|operations?|supervis(?:or|ion)|engineer|changes?)\b/i, /\bfield\s+(?:operations?|engineer(?:ing)?|service|support)\b/i]
  },
  {
    id: "maintenance-ops",
    label: "Preventive & field maintenance",
    category: "operations",
    weight: 7,
    patterns: [/\bpreventive\s+maintenance\b/i, /\bcorrective\s+maintenance\b/i, /\bcommissioning\b/i, /\bequipment\s+(?:testing|readiness|maintenance)\b/i]
  },
  {
    id: "lpg",
    label: "LPG safety, handling & operations",
    category: "operations",
    weight: 8,
    patterns: [/\blpg\b/i, /\bliquefied\s+petroleum\s+gas\b/i, /\bcylinder\s+inspection\b/i, /\bgas\s+(?:plant|depot|station|safety|operations?)\b/i]
  },
  {
    id: "procurement",
    label: "Procurement & vendor coordination",
    category: "operations",
    weight: 7,
    patterns: [/\bprocurement\b/i, /\bpurchase\s+(?:request|order)s?\b/i, /\bvendor\s+(?:coordination|management)\b/i, /\bsourcing\b/i]
  },
  {
    id: "inventory",
    label: "Inventory & stock control",
    category: "operations",
    weight: 7,
    patterns: [/\binventory\s*(?:management|control|tracking)?\b/i, /\bstock\s*(?:levels?|control|out)s?\b/i, /\bwarehouse\b/i]
  },
  {
    id: "logistics",
    label: "Logistics & delivery scheduling",
    category: "operations",
    weight: 7,
    patterns: [/\blogistics\b/i, /\bdelivery\s+scheduling\b/i, /\bsupply\s+chain\b/i, /\bdispatch\b/i]
  },
  {
    id: "technical-sales",
    label: "Technical sales & customer follow-up",
    category: "operations",
    weight: 6,
    patterns: [/\btechnical\s+sales\b/i, /\bsales\s+engineer\b/i, /\bcustomer\s+follow[- ]?up\b/i, /\bbusiness\s+development\b/i]
  },
  {
    id: "nse",
    label: "Nigerian Society of Engineers (NSE)",
    category: "operations",
    weight: 5,
    patterns: [/\bnse\b/i, /\bnigerian\s+society\s+of\s+engineers\b/i]
  },
  {
    id: "travel",
    label: "Field travel readiness (up to 80%)",
    category: "operations",
    weight: 5,
    patterns: [/\bwilling(?:ness)?\s+to\s+travel\b/i, /\bfrequent\s+travel\b/i, /\btravel\s+(?:required|up\s+to)\b/i, /\bfield\s+travel\b/i]
  },
  {
    id: "customer-service",
    label: "Customer support & communication",
    category: "digital",
    weight: 5,
    patterns: [/\bcustomer\s+(?:service|support|relations|experience)\b/i, /\beffective\s+communication\b/i, /\bstakeholder\s+communication\b/i]
  },
  {
    id: "ecommerce-web",
    label: "E-commerce & web management",
    category: "digital",
    weight: 5,
    patterns: [/\be-?commerce\b/i, /\bweb\s+management\b/i, /\bwebsite\s+(?:management|admin|updates?)\b/i]
  },
  {
    id: "social-content",
    label: "Content creation & social media management",
    category: "digital",
    weight: 5,
    patterns: [/\bsocial\s+media\b/i, /\bcontent\s+creat(?:ion|or)\b/i, /\bbrand(?:ing)?\s+manager\b/i, /\bmultimedia\b/i]
  },
  {
    id: "digital-marketing",
    label: "Digital marketing fundamentals",
    category: "digital",
    weight: 4,
    patterns: [/\bdigital\s+marketing\b/i, /\bdigital\s+engagement\b/i, /\bcampaigns?\b/i]
  },
  {
    id: "team-leadership",
    label: "Teamwork & resource management",
    category: "digital",
    weight: 4,
    patterns: [/\bteam\s+(?:player|work|lead(?:er|ership)?)\b/i, /\bcross-functional\b/i, /\bresource\s+management\b/i, /\btime\s+management\b/i]
  }
];

export const GAP_CHECKS = [
  { id: "autocad", label: "AutoCAD / CAD drafting", pattern: /\bautocad\b|\bcad\s+design\b/i },
  { id: "etap", label: "ETAP power system analysis", pattern: /\betap\b/i },
  { id: "matlab", label: "MATLAB / Simulink", pattern: /\bmatlab\b|\bsimulink\b/i },
  { id: "plc-scada", label: "PLC / SCADA automation", pattern: /\bplc\b|\bscada\b/i },
  { id: "revit-bim", label: "Revit / BIM modelling", pattern: /\brevit\b|\bbim\b/i },
  { id: "coren", label: "COREN registration", pattern: /\bcoren\b/i },
  { id: "pmp", label: "PMP / PRINCE2 certification", pattern: /\bpmp\b|\bprince2\b/i },
  { id: "nebosh", label: "NEBOSH / formal HSE Level 3", pattern: /\bnebosh\b|\bhse\s*level\s*3\b|\biosh\b/i },
  { id: "software-dev", label: "Advanced software / cloud stack (Python, AWS, SQL)", pattern: /\bpython\b|\baws\b|\bazure\b|\bkubernetes\b|\bterraform\b/i },
  { id: "postgrad", label: "Postgraduate degree (M.Sc. / M.Eng. / PhD)", pattern: /\bm\.?\s*sc\.?\b|\bm\.?\s*eng\.?\b|\bmaster'?s\s+degree\b|\bphd\b/i },
  { id: "senior-years", label: "5+ years experience requirement", pattern: /\b(?:[5-9]|1[0-9])\+?\s*(?:years?|yrs?)\b/i },
  { id: "drivers-license", label: "Valid driver's license", pattern: /\bdriver'?s?\s+licen[cs]e\b|\bdriving\s+licen[cs]e\b/i }
];

const INDEED_DOMAINS = {
  global: "https://www.indeed.com/jobs",
  ng: "https://ng.indeed.com/jobs",
  uk: "https://uk.indeed.com/jobs",
  ca: "https://ca.indeed.com/jobs"
};

/**
 * Analyse how well a job description (and optional CRM skills list) matches Emmanuel's CV.
 */
export function analyzeJobFit(description, extraSkills = []) {
  const skillsText = Array.isArray(extraSkills) ? extraSkills.filter(Boolean).join(", ") : "";
  const combined = `${String(description ?? "")} ${skillsText}`.trim();

  if (combined.length < 20) {
    return {
      valid: false,
      score: null,
      label: "Add a description",
      tier: "empty",
      summary: "Paste at least a short role description (20+ characters) for a useful comparison.",
      matches: [],
      gaps: [],
      coreCount: 0
    };
  }

  const matches = CV_SKILLS.filter(skill => skill.patterns.some(regex => regex.test(combined)))
    .sort((a, b) => b.weight - a.weight);

  const gaps = GAP_CHECKS.filter(check => check.pattern.test(combined))
    .map(check => ({ id: check.id, label: check.label }));

  const coreCount = matches.filter(skill => skill.category === "core").length;
  const totalWeight = matches.reduce((sum, skill) => sum + skill.weight, 0);
  const rawScore = totalWeight === 0 ? 0 : Math.min(100, Math.round(totalWeight * 1.65));

  let label = "Low match";
  let tier = "low";
  if (rawScore >= 75) {
    label = "Strong match";
    tier = "strong";
  } else if (rawScore >= 50) {
    label = "Potential match";
    tier = "potential";
  } else if (rawScore >= 25) {
    label = "Partial match";
    tier = "partial";
  }

  let summary;
  if (!matches.length) {
    summary = "No keyword overlap was found with Emmanuel's engineering, operations, IT support, training, or digital CV profile.";
  } else {
    const coreNote = coreCount
      ? ` including ${coreCount} core engineering/technical strength${coreCount === 1 ? "" : "s"}`
      : "";
    const gapNote = gaps.length
      ? ` Check ${gaps.length} requirement${gaps.length === 1 ? "" : "s"} below not explicitly listed on the CV.`
      : "";
    summary = `${matches.length} relevant CV theme${matches.length === 1 ? "" : "s"} identified${coreNote}.${gapNote}`;
  }

  return {
    valid: true,
    score: rawScore,
    label,
    tier,
    summary,
    matches: matches.map(({ id, label: skillLabel, category, weight }) => ({
      id,
      label: skillLabel,
      category,
      weight
    })),
    gaps,
    coreCount
  };
}


/** Personal fit check based only on the signed-in candidate's saved profile terms. */
export function analyzeJobFitForProfile(description, profile) {
  const text = String(description ?? '').toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim();
  const terms = [...new Map([
    ...(Array.isArray(profile?.skills) ? profile.skills : []),
    ...(Array.isArray(profile?.cvSkills) ? profile.cvSkills : []),
    ...(Array.isArray(profile?.targetRoles) ? profile.targetRoles : []),
    ...(Array.isArray(profile?.cvRoles) ? profile.cvRoles : []),
    profile?.headline || ''
  ].map(value => String(value || '').trim()).filter(value => value.length > 1)
    .map(value => [value.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim(), value]))].map(([, value]) => value);

  if (text.length < 20) return { valid: false, score: null, label: 'Add a description', tier: 'empty', summary: 'Paste at least a short role description (20+ characters) for a useful comparison.', matches: [], gaps: [], coreCount: 0 };
  if (!terms.length) return { valid: false, score: null, label: 'Complete your profile', tier: 'empty', summary: 'Add target roles or skills to your candidate profile to get a personal fit estimate.', matches: [], gaps: [], coreCount: 0 };

  const includesTerm = term => {
    const normalized = term.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim();
    return normalized && (` ${text} `).includes(` ${normalized} `);
  };
  const matches = terms.filter(includesTerm).map((label, index) => ({ id: `profile-${index}`, label, category: 'core', weight: 1 }));
  const score = Math.round((matches.length / terms.length) * 100);
  const gaps = [];
  const tier = score >= 75 ? 'strong' : score >= 50 ? 'potential' : score >= 25 ? 'partial' : 'low';
  const label = tier === 'strong' ? 'Strong match' : tier === 'potential' ? 'Potential match' : tier === 'partial' ? 'Partial match' : 'Low match';
  const summary = matches.length
    ? `${matches.length} of ${terms.length} roles or skills from your profile appear in this job description. Treat this as a keyword guide, not a hiring decision.`
    : 'No saved role or skill terms from your profile appear in this job description. Add relevant skills or roles to improve the estimate.';
  return { valid: true, score, label, tier, summary, matches, gaps, coreCount: matches.length };
}

/**
 * Build a live Indeed or LinkedIn search URL without scraping either site.
 */
export function buildJobSearchUrl(provider, keyword, location, region = "ng") {
  const safeKeyword = String(keyword ?? "").trim() || "Electrical Engineer";
  const safeLocation = String(location ?? "").trim() || "Lagos, Nigeria";

  if (provider === "linkedin") {
    return `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(safeKeyword)}&location=${encodeURIComponent(safeLocation)}`;
  }

  const base = INDEED_DOMAINS[region] || INDEED_DOMAINS.global;
  return `${base}?q=${encodeURIComponent(safeKeyword)}&l=${encodeURIComponent(safeLocation)}`;
}
