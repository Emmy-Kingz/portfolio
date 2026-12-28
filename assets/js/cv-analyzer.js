/**
 * Browser-only CV keyword extraction for job-search suggestions.
 * The source CV text is never sent to a server by this module.
 */

const SKILL_CATALOG = [
  { term: "Electrical engineering", category: "Engineering", pattern: /\belectrical(?:\s+(?:and|&)\s*electronics?)?\s+engineering\b|\belectrical engineer\b/i },
  { term: "Solar PV", category: "Engineering", pattern: /\bsolar\s*(?:pv|photovoltaic)?\b|\bphotovoltaic\b/i },
  { term: "Power systems", category: "Engineering", pattern: /\bpower\s+systems?\b|\bpower\s+distribution\b/i },
  { term: "Transformer maintenance", category: "Engineering", pattern: /\btransformer(?:s)?\b|\bsubstation(?:s)?\b/i },
  { term: "Electrical installation", category: "Engineering", pattern: /\belectrical\s+(?:installation|wiring|maintenance)\b/i },
  { term: "Troubleshooting", category: "Engineering", pattern: /\btroubleshoot(?:ing)?\b|\bfault\s+(?:finding|diagnosis|analysis)\b/i },
  { term: "PLC / SCADA", category: "Engineering", pattern: /\bplc\b|\bscada\b/i },
  { term: "AutoCAD", category: "Engineering", pattern: /\bautocad\b/i },
  { term: "ETAP", category: "Engineering", pattern: /\betap\b/i },
  { term: "MATLAB / Simulink", category: "Engineering", pattern: /\bmatlab\b|\bsimulink\b/i },
  { term: "HSE / safety compliance", category: "Engineering", pattern: /\bhse\b|\bhealth\s+(?:and|&)\s+safety\b|\bsafety\s+compliance\b/i },
  { term: "HVAC", category: "Engineering", pattern: /\bhvac\b|\bheating,?\s+ventilation\b/i },
  { term: "Maintenance planning", category: "Engineering", pattern: /\bpreventive\s+maintenance\b|\bmaintenance\s+planning\b/i },
  { term: "Software development", category: "Software & IT", pattern: /\bsoftware\s+(?:development|developer|engineering)\b/i },
  { term: "JavaScript", category: "Software & IT", pattern: /\bjavascript\b/i },
  { term: "TypeScript", category: "Software & IT", pattern: /\btypescript\b/i },
  { term: "React", category: "Software & IT", pattern: /\breact(?:\.js)?\b/i },
  { term: "Node.js", category: "Software & IT", pattern: /\bnode\.?js\b/i },
  { term: "Python", category: "Software & IT", pattern: /\bpython\b/i },
  { term: "Java", category: "Software & IT", pattern: /\bjava\b/i },
  { term: "PHP", category: "Software & IT", pattern: /\bphp\b/i },
  { term: "HTML / CSS", category: "Software & IT", pattern: /\bhtml\b|\bcss\b/i },
  { term: "SQL", category: "Data & Analytics", pattern: /\bsql\b/i },
  { term: "Excel", category: "Data & Analytics", pattern: /\bexcel\b|\bspreadsheets?\b/i },
  { term: "Power BI", category: "Data & Analytics", pattern: /\bpower\s*bi\b/i },
  { term: "Tableau", category: "Data & Analytics", pattern: /\btableau\b/i },
  { term: "Data analysis", category: "Data & Analytics", pattern: /\bdata\s+anal(?:ysis|yst|ytics)\b/i },
  { term: "Data visualization", category: "Data & Analytics", pattern: /\bdata\s+visuali[sz]ation\b|\bdashboards?\b/i },
  { term: "Machine learning", category: "Data & Analytics", pattern: /\bmachine\s+learning\b|\bai\s+models?\b/i },
  { term: "Graphic design", category: "Design & Media", pattern: /\bgraphic\s+design(?:er)?\b/i },
  { term: "UI / UX design", category: "Design & Media", pattern: /\bui\s*\/?\s*ux\b|\buser\s+experience\b|\buser\s+interface\b/i },
  { term: "Figma", category: "Design & Media", pattern: /\bfigma\b/i },
  { term: "Adobe Photoshop", category: "Design & Media", pattern: /\bphotoshop\b/i },
  { term: "Adobe Illustrator", category: "Design & Media", pattern: /\billustrator\b/i },
  { term: "Canva", category: "Design & Media", pattern: /\bcanva\b/i },
  { term: "Video editing", category: "Design & Media", pattern: /\bvideo\s+edit(?:ing|or)\b|\bpost[- ]production\b/i },
  { term: "Adobe Premiere Pro", category: "Design & Media", pattern: /\bpremiere\s+pro\b/i },
  { term: "After Effects", category: "Design & Media", pattern: /\bafter\s+effects\b/i },
  { term: "DaVinci Resolve", category: "Design & Media", pattern: /\bdavinci\s+resolve\b/i },
  { term: "Motion graphics", category: "Design & Media", pattern: /\bmotion\s+graphics?\b/i },
  { term: "Content creation", category: "Marketing & Communications", pattern: /\bcontent\s+creat(?:ion|or)\b|\bcontent\s+production\b/i },
  { term: "Social media management", category: "Marketing & Communications", pattern: /\bsocial\s+media\s+(?:management|manager|strategy|marketing)\b/i },
  { term: "Digital marketing", category: "Marketing & Communications", pattern: /\bdigital\s+marketing\b/i },
  { term: "SEO", category: "Marketing & Communications", pattern: /\bseo\b|\bsearch\s+engine\s+optim(?:i[sz]ation|isation)\b/i },
  { term: "Google Ads", category: "Marketing & Communications", pattern: /\bgoogle\s+ads\b|\badwords\b/i },
  { term: "Meta Ads", category: "Marketing & Communications", pattern: /\bmeta\s+ads\b|\bfacebook\s+ads\b|\binstagram\s+ads\b/i },
  { term: "Copywriting", category: "Marketing & Communications", pattern: /\bcopywrit(?:ing|er)\b/i },
  { term: "Email marketing", category: "Marketing & Communications", pattern: /\bemail\s+marketing\b|\bmailchimp\b/i },
  { term: "Brand strategy", category: "Marketing & Communications", pattern: /\bbrand\s+(?:strategy|management|identity|development)\b/i },
  { term: "Project management", category: "Business & Operations", pattern: /\bproject\s+management\b|\bproject\s+manager\b/i },
  { term: "Product management", category: "Business & Operations", pattern: /\bproduct\s+management\b|\bproduct\s+manager\b/i },
  { term: "Operations management", category: "Business & Operations", pattern: /\boperations?\s+management\b|\boperations?\s+manager\b/i },
  { term: "Procurement", category: "Business & Operations", pattern: /\bprocurement\b|\bpurchasing\b/i },
  { term: "Supply chain", category: "Business & Operations", pattern: /\bsupply\s+chain\b|\blogistics\b/i },
  { term: "Inventory management", category: "Business & Operations", pattern: /\binventory\s+(?:management|control)\b|\bstock\s+control\b/i },
  { term: "Customer service", category: "Business & Operations", pattern: /\bcustomer\s+(?:service|support|experience|relations)\b/i },
  { term: "Sales", category: "Business & Operations", pattern: /\bsales\s+(?:management|operations|executive|representative)\b|\bbusiness\s+development\b/i },
  { term: "CRM", category: "Business & Operations", pattern: /\bcrm\b|\bcustomer\s+relationship\s+management\b/i },
  { term: "HubSpot", category: "Business & Operations", pattern: /\bhubspot\b/i },
  { term: "Salesforce", category: "Business & Operations", pattern: /\bsalesforce\b/i },
  { term: "Accounting", category: "Finance", pattern: /\baccount(?:ing|ant|ancy)\b/i },
  { term: "Financial analysis", category: "Finance", pattern: /\bfinancial\s+anal(?:ysis|yst)\b/i },
  { term: "Financial reporting", category: "Finance", pattern: /\bfinancial\s+report(?:ing|s)\b|\bfinancial\s+statements?\b/i },
  { term: "Auditing", category: "Finance", pattern: /\bauditing\b|\bauditor\b/i },
  { term: "Human resources", category: "People & Administration", pattern: /\bhuman\s+resources?\b|\bhr\s+(?:officer|manager|generalist|assistant)\b/i },
  { term: "Recruitment", category: "People & Administration", pattern: /\brecruit(?:ment|ing|er)\b|\btalent\s+acquisition\b/i },
  { term: "Administrative support", category: "People & Administration", pattern: /\badministrative\s+(?:support|officer|assistant|management)\b|\boffice\s+management\b/i },
  { term: "Event coordination", category: "People & Administration", pattern: /\bevent\s+(?:planning|coordination|management)\b/i },
  { term: "Teaching", category: "Education & Training", pattern: /\bteach(?:ing|er)\b|\binstructional\s+delivery\b/i },
  { term: "Tutoring", category: "Education & Training", pattern: /\btutor(?:ing)?\b|\bacademic\s+support\b/i },
  { term: "Training & facilitation", category: "Education & Training", pattern: /\btraining\s+(?:delivery|facilitation|sessions?)\b|\bfacilitat(?:or|ion)\b/i },
  { term: "Curriculum development", category: "Education & Training", pattern: /\bcurriculum\s+development\b|\blesson\s+planning\b/i },
  { term: "Public health", category: "Healthcare", pattern: /\bpublic\s+health\b|\bhealthcare\s+program(?:me|s)?\b/i },
  { term: "Patient care", category: "Healthcare", pattern: /\bpatient\s+care\b|\bclinical\s+care\b/i },
  { term: "Laboratory skills", category: "Healthcare", pattern: /\bmedical\s+laboratory\b|\blaboratory\s+technician\b|\blab\s+technician\b/i },
  { term: "WordPress", category: "Tools & Platforms", pattern: /\bwordpress\b/i },
  { term: "Firebase", category: "Tools & Platforms", pattern: /\bfirebase\b/i },
  { term: "Git / GitHub", category: "Tools & Platforms", pattern: /\bgit(?:hub)?\b/i },
  { term: "AWS / cloud", category: "Tools & Platforms", pattern: /\baws\b|\bamazon\s+web\s+services\b|\bcloud\s+computing\b/i },
  { term: "Microsoft Office", category: "Tools & Platforms", pattern: /\bmicrosoft\s+(?:office|365|word|powerpoint)\b/i }
];

const ROLE_CATALOG = [
  { label: "Electrical Engineer", pattern: /\belectrical\s+(?:and\s+)?electronics?\s+engineer\b|\belectrical engineer\b/i },
  { label: "Solar PV Engineer", pattern: /\bsolar\s+(?:pv\s+)?engineer\b|\bsolar\s+technician\b/i },
  { label: "Mechanical Engineer", pattern: /\bmechanical engineer\b/i },
  { label: "Civil Engineer", pattern: /\bcivil engineer\b/i },
  { label: "Software Developer", pattern: /\bsoftware developer\b|\bsoftware engineer\b/i },
  { label: "Frontend Developer", pattern: /\bfront[- ]end developer\b|\breact developer\b/i },
  { label: "Backend Developer", pattern: /\bback[- ]end developer\b|\bnode(?:\.js)? developer\b/i },
  { label: "Web Developer", pattern: /\bweb developer\b|\bweb designer\b/i },
  { label: "Data Analyst", pattern: /\bdata analyst\b|\bdata analytics specialist\b/i },
  { label: "Data Scientist", pattern: /\bdata scientist\b/i },
  { label: "Business Analyst", pattern: /\bbusiness analyst\b/i },
  { label: "Project Manager", pattern: /\bproject manager\b|\bproject management professional\b/i },
  { label: "Product Manager", pattern: /\bproduct manager\b/i },
  { label: "Graphic Designer", pattern: /\bgraphic designer\b|\bvisual designer\b/i },
  { label: "UI / UX Designer", pattern: /\bui\s*\/?\s*ux designer\b|\bproduct designer\b/i },
  { label: "Video Editor", pattern: /\bvideo editor\b|\bvideo editing specialist\b/i },
  { label: "Digital Marketing Specialist", pattern: /\bdigital marketing specialist\b|\bdigital marketer\b/i },
  { label: "Social Media Manager", pattern: /\bsocial media manager\b/i },
  { label: "Content Creator", pattern: /\bcontent creator\b|\bcontent producer\b/i },
  { label: "Accountant", pattern: /\baccountant\b|\baccounting officer\b/i },
  { label: "Financial Analyst", pattern: /\bfinancial analyst\b/i },
  { label: "Human Resources Officer", pattern: /\bhuman resources officer\b|\bhr officer\b/i },
  { label: "Administrative Officer", pattern: /\badministrative officer\b|\badmin officer\b/i },
  { label: "Customer Service Officer", pattern: /\bcustomer service (?:officer|representative|executive)\b/i },
  { label: "Teacher / Instructor", pattern: /\bteacher\b|\binstructor\b|\blecturer\b/i },
  { label: "Training Specialist", pattern: /\btraining specialist\b|\blearning and development\b/i },
  { label: "Public Health Officer", pattern: /\bpublic health officer\b|\bpublic health specialist\b/i }
];

const ROLE_BY_CATEGORY = {
  Engineering: "Engineering Technician",
  "Software & IT": "Software Developer",
  "Data & Analytics": "Data Analyst",
  "Design & Media": "Graphic Designer",
  "Marketing & Communications": "Digital Marketing Specialist",
  "Business & Operations": "Operations Officer",
  Finance: "Financial Analyst",
  "People & Administration": "Administrative Officer",
  "Education & Training": "Training Specialist",
  Healthcare: "Healthcare Assistant"
};

function countMatches(text, pattern) {
  const flags = [...new Set((pattern.flags || "").replace(/[gy]/g, "") + "g")].join("");
  return (text.match(new RegExp(pattern.source, flags)) || []).length;
}

/**
 * Analyse a pasted/extracted CV and return role, skill and search-keyword suggestions.
 * This is keyword assistance, not a qualification check or hiring decision.
 */
export function analyzeCvText(input) {
  const text = String(input ?? "").replace(/[\u2012-\u2015]/g, "-").trim();
  if (text.length < 80) {
    return {
      valid: false,
      message: "Add at least 80 characters of CV text so there is enough context to identify useful search terms.",
      roles: [],
      suggestedRoles: [],
      skills: [],
      categories: [],
      searchQueries: []
    };
  }

  const searchable = text.toLowerCase();
  const skills = SKILL_CATALOG.map(item => ({
    term: item.term,
    category: item.category,
    count: countMatches(searchable, item.pattern)
  }))
    .filter(item => item.count > 0)
    .sort((a, b) => b.count - a.count || a.term.localeCompare(b.term));

  const roles = ROLE_CATALOG
    .filter(role => role.pattern.test(searchable))
    .map(role => role.label);

  const categories = [...new Set(skills.map(skill => skill.category))];
  const suggestedRoles = [];
  for (const category of categories) {
    if (ROLE_BY_CATEGORY[category] && !roles.includes(ROLE_BY_CATEGORY[category])) {
      suggestedRoles.push(ROLE_BY_CATEGORY[category]);
    }
  }

  const primaryRole = roles[0] || suggestedRoles[0] || "";
  const topSkills = skills.filter(skill => skill.category !== "Tools & Platforms").slice(0, 5);
  const topTools = skills.filter(skill => skill.category === "Tools & Platforms").slice(0, 3);
  const searchQueries = [];
  for (const role of roles.slice(0, 3)) searchQueries.push(role);
  if (primaryRole && topSkills.length) searchQueries.push([primaryRole, ...topSkills.slice(0, 3).map(skill => skill.term)].join(" "));
  if (primaryRole && topTools.length) searchQueries.push([primaryRole, ...topTools.map(skill => skill.term)].join(" "));
  if (!searchQueries.length && topSkills.length) searchQueries.push(topSkills.slice(0, 4).map(skill => skill.term).join(" "));
  const uniqueQueries = [...new Set(searchQueries.map(query => query.trim()).filter(Boolean))].slice(0, 5);

  const summary = skills.length
    ? "Found " + skills.length + " recognisable skills or tools across " + categories.length + " skill area" + (categories.length === 1 ? "" : "s") + ". Use the role suggestions as starting points, then adjust them to your actual experience and target level."
    : "The text was read, but no terms in the current keyword library were recognised. Add a clear skills section or a target role title and analyse again.";

  return {
    valid: true,
    message: "",
    summary,
    roles,
    suggestedRoles,
    skills,
    categories,
    searchQueries: uniqueQueries,
    characterCount: text.length
  };
}
