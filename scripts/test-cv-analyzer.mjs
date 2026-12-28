import assert from "node:assert/strict";
import { analyzeCvText } from "../assets/js/cv-analyzer.js";

const engineering = analyzeCvText(`
Electrical and Electronics Engineer with experience in solar PV installation,
transformer maintenance, electrical installation, AutoCAD, ETAP, safety compliance
and preventive maintenance. Skilled in Excel and project management.
`);
assert.equal(engineering.valid, true);
assert.ok(engineering.skills.some(skill => skill.term === "Solar PV"));
assert.ok(engineering.skills.some(skill => skill.term === "AutoCAD"));
assert.ok(engineering.roles.includes("Electrical Engineer"));
assert.ok(engineering.searchQueries.length > 0);

const creative = analyzeCvText(`
Graphic Designer and Content Creator with digital marketing experience.
Skills include social media management, SEO, Canva, Adobe Photoshop,
Premiere Pro, video editing, brand strategy and copywriting.
`);
assert.ok(creative.skills.some(skill => skill.term === "Graphic design"));
assert.ok(creative.skills.some(skill => skill.term === "Video editing"));
assert.ok(creative.roles.includes("Graphic Designer"));
assert.ok(creative.searchQueries.some(query => /Graphic Designer|Digital Marketing/i.test(query)));

const data = analyzeCvText(`
Financial Analyst experienced in data analysis, SQL, Excel, Power BI,
Tableau, financial reporting, auditing and dashboard creation.
`);
assert.ok(data.skills.some(skill => skill.term === "Power BI"));
assert.ok(data.skills.some(skill => skill.term === "Financial reporting"));
assert.ok(data.roles.includes("Financial Analyst"));

const short = analyzeCvText("Too short");
assert.equal(short.valid, false);

console.log("CV analyser tests passed: engineering, creative, finance/data and minimum-input cases.");
