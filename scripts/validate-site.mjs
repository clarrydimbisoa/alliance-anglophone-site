import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() && name !== ".git" ? walk(path) : [path];
  });
}

const allFiles = walk(root);
const htmlFiles = allFiles.filter((file) => file.endsWith(".html"));
const primary = htmlFiles.filter((file) => /\/(fr|en|mg)\//.test(file));
const pricingPages = new Set(["fr/tarifs.html", "en/pricing.html", "mg/saram-piofanana.html"]);
const secondChancePages = new Set(["fr/seconde-chance.html", "en/second-chance.html", "mg/fahafahana-faharoa.html"]);
const tuitionAmount = /\b\d{2,3}(?:[ ,.\u00a0]|&nbsp;)*000\s*Ar\b/i;

for (const path of primary) {
  const file = path.slice(root.length);
  const html = readFileSync(path, "utf8");
  assert(/^<!DOCTYPE html>/i.test(html), `${file}: missing HTML5 doctype`);
  assert(/<html\s+lang="(fr|en|mg)"/i.test(html), `${file}: missing or invalid language`);
  assert((html.match(/<h1\b/gi) || []).length === 1, `${file}: expected exactly one h1`);
  assert(/<title>[^<]+<\/title>/i.test(html), `${file}: missing title`);
  assert(/<meta\s+name="description"\s+content="[^"]+"\s*\/?\s*>/i.test(html), `${file}: missing or malformed description`);
  assert(!/>\s*\/>/.test(html), `${file}: stray self-closing fragment appears as visible text`);
  assert(/<link\s+rel="canonical"\s+href="https:\/\/allianceanglophone\.mg\//i.test(html), `${file}: missing canonical URL`);
  assert(!/<style>/i.test(html), `${file}: inline style block should be consolidated`);
  const refresh = /(?:en\/(?:index|registration|contact)|fr\/(?:index|inscription|contact)|mg\/(?:index|fisoratana|fifandraisana))\.html$/.test(file);
  const scriptVersion = refresh ? "20261230-1" : "20261222-2";
  assert(html.includes("assets/style-v2.css?v=20261222-2") && html.includes("assets/site-v2.js?v=" + scriptVersion), file + ": missing shared asset cache version");
  if (refresh) assert(html.includes("assets/enrollment-polish-v1.css?v=20261230-2"), file + ": missing enrollment appearance stylesheet");
  assert(html.includes("site-v2.js"), `${file}: missing shared navigation/accessibility script`);
  assert(html.includes("favicon-32.png"), `${file}: missing favicon`);
  assert(html.includes('property="og:image"'), `${file}: missing Open Graph image`);
  assert(!/EnglishSkillsBooster|logo\.JPG|flag-(?:fr|us|mg)\.png|assets\/style\.css|mobile-nav\.js/i.test(html), `${file}: stale branding or asset reference`);
  assert(!/opening soon|currently being prepared|next two months|kasaina hisokatra tsy ho ela|ho avy tsy ho ela/i.test(html), `${file}: stale launch timing`);
  assert(!/first Monday of every month|premier lundi de chaque mois|Alatsinainy voalohany amin’ny volana|in-person classes are not planned|les cours en présentiel ne sont pas prévus|tsy mbola kasaina amin’ity taona ity/i.test(html), `${file}: outdated class format or cohort wording remains`);
  assert(!/Lot 120 CMM|physical learning hub is under preparation|futur centre physique.*préparation|centre physique.*eo am-panomanana/i.test(html), `${file}: private venue or preparation details must not be public`);
  assert(!/(?<!\d)50(?:[ ,.\u00a0]|&nbsp;)*000\s*Ar/i.test(html), `${file}: discontinued 50,000 Ar launch price remains`);
  assert(!/(?:15|22|29) (?:August|août|Aogositra) 2026/i.test(html), `${file}: obsolete August sample-lesson date remains`);
  assert(!html.includes("js-trial-cta"), `${file}: active free-trial registration link remains`);
  assert(!/(?:free[- ]trial|trial week|semaine d’essai|cours d’essai|herinandro fitsapana|fisoratana amin’ny essai)/i.test(html), `${file}: temporary trial campaign wording remains`);
  assert(!/(?:pilot 2026 price|tarif pilote 2026|vidiny pilote 2026)/i.test(html), `${file}: temporary pilot-price wording remains`);
  assert(!/(?:another September 2026 cohort|cohorte de novembre 2026|cohorte hafa amin’ny Septambra 2026|7 September 2026|7 septembre 2026|7 Septambra 2026)/i.test(html), `${file}: date-specific launch wording remains`);
  assert(!/(?:scheduled cohort|cohortes planifiées|cohorte voalahatra)/i.test(html), `${file}: vague cohort schedule remains`);
  if (!secondChancePages.has(file)) assert(/early February 2027|début février 2027|fiandohan’ny Febroary 2027/i.test(html), `${file}: February 2027 monthly cohort schedule is missing`);
  if (!pricingPages.has(file)) assert(!tuitionAmount.test(html), `${file}: numerical tuition must appear only on the pricing page`);

  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert(duplicateIds.length === 0, `${file}: duplicate IDs ${[...new Set(duplicateIds)].join(", ")}`);

  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); } catch (error) { errors.push(`${file}: invalid JSON-LD (${error.message})`); }
  }

  for (const match of html.matchAll(/<(?:a|link|img|script)[^>]+(?:href|src)="([^"]+)"/gi)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|tel:|#|data:)/i.test(target)) continue;
    const clean = target.split(/[?#]/)[0];
    if (!clean) continue;
    const resolved = clean.startsWith("/") ? join(root, clean) : normalize(join(dirname(path), clean));
    assert(existsSync(resolved), `${file}: broken local reference ${target}`);
  }
}

for (const file of ["fr/programmes.html", "en/programs.html", "mg/programa.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert((html.match(/<article class="program-card">/g) || []).length === 16, `${file}: expected 16 program cards`);
  assert((html.match(/"@type": "Course"/g) || []).length === 16, `${file}: expected 16 Course schema entries`);
  assert(html.includes('class="program-grid swipe-track"'), `${file}: missing touch-friendly programme track`);
}

for (const file of ["fr/tarifs.html", "en/pricing.html", "mg/saram-piofanana.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert((html.match(/<article class="price-card(?: featured)?">/g) || []).length === 14, `${file}: expected 14 pricing cards`);
  assert((html.match(/<article class="price-card featured">/g) || []).length === 1, `${file}: General English should be featured once`);
  assert(html.includes('class="pricing-grid swipe-track"'), `${file}: missing touch-friendly pricing track`);
  assert(/90(?:[ ,.\u00a0]|&nbsp;)*000\s*Ar/i.test(html), `${file}: missing 90,000 Ar General English price`);
  assert(/125(?:[ ,.\u00a0]|&nbsp;)*000\s*Ar/i.test(html), `${file}: missing 125,000 Ar specialist price`);
}

for (const file of ["fr/inscription.html", "en/registration.html", "mg/fisoratana.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert((html.match(/<option/g) || []).length === 86, `${file}: registration choices are not in parity`);
  assert((html.match(/class="quick-path-card/g) || []).length === 2, `${file}: expected General English and specialist quick paths`);
  assert(!html.includes("trial-closed-status"), `${file}: closed-trial status should not be public`);
  assert(/<details class="full-registration">/.test(html), `${file}: detailed registration form should remain available`);
  assert((html.match(/class="privacy-consent"/g) || []).length === 2, `${file}: missing privacy/terms acknowledgements`);
  for (const token of ['autocomplete="name"', 'autocomplete="tel"', 'autocomplete="email"', 'autocomplete="address-level2"', 'id="cohort"', "registration-v2.js"]) {
    assert(html.includes(token), `${file}: missing ${token}`);
  }
  assert(!/<a href="[^"]+">(?:privacy|terms|confidentialite|conditions|tsiambaratelo|fepetra)\.html<\/a>/i.test(html), `${file}: raw filename used as consent-link label`);
  assert(/<aside class="side-card">[\s\S]*?href="https:\/\/wa\.me\/261349201200"/i.test(html), `${file}: help CTA must open WhatsApp`);
  assert(/Next cohort.+early February 2027|Prochaine cohorte.+début février 2027|Cohorte manaraka.+fiandohan’ny Febroary 2027/i.test(html), `${file}: missing February 2027 next-cohort choice`);
  assert(/later monthly cohort|Cohorte d’un mois ultérieur|Cohorte amin’ny volana manaraka/i.test(html), `${file}: missing later monthly-cohort choice`);
  assert(/Flexible start|Date flexible|Daty malalaka/i.test(html), `${file}: missing flexible-start choice`);
  assert((html.match(/https:\/\/wa\.me\/261349201200\?text=/g) || []).length >= 2, `${file}: registration must preserve prepared WhatsApp options`);
  assert((html.match(/mailto:contact@allianceanglophone\.mg\?subject=[^"]+&amp;body=/g) || []).length >= 2 && html.includes('name="channel" value="email"'), `${file}: registration must offer both prepared email links and detailed email submission`);
  const pricingHref = file.startsWith("fr/") ? "tarifs.html" : file.startsWith("en/") ? "pricing.html" : "saram-piofanana.html";
  assert((html.match(new RegExp(`class="quick-path-price-link" href="${pricingHref}"`, "g")) || []).length === 2, `${file}: quick paths must link to the single pricing source`);
}

for (const file of [
  "fr/index.html", "fr/programmes.html", "fr/tarifs.html", "fr/inscription.html", "fr/mission.html",
  "en/index.html", "en/programs.html", "en/pricing.html", "en/registration.html", "en/mission.html",
  "mg/index.html", "mg/programa.html", "mg/saram-piofanana.html", "mg/fisoratana.html", "mg/iraka.html"
]) {
  const html = readFileSync(join(root, file), "utf8");
  assert(/CEFR|CECRL/i.test(html), `${file}: CEFR-informed positioning is missing`);
}

for (const file of ["fr/index.html", "en/index.html", "mg/index.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  const regHref = file.startsWith("fr/") ? "inscription.html" : file.startsWith("en/") ? "registration.html" : "fisoratana.html";
  assert((html.match(new RegExp(`data-event="registration_view" href="${regHref}"`, "g")) || []).length === 2, `${file}: both enrollment buttons must open the localized registration page`);
  assert((html.match(/mailto:contact@allianceanglophone\.mg\?subject=[^"]+&amp;body=/g) || []).length >= 2, `${file}: homepage must include two prepared independent email options`);
  assert(!html.includes("trial-closed-status"), `${file}: closed-trial status should not be public`);
  assert((html.match(/class="faq-item/g) || []).length === 4, `${file}: expected four concise FAQ items`);
  assert(/year-round|toute l’année|mandritra ny taona/i.test(html), `${file}: evergreen registration wording is not visible`);
  const approvedPositioning = file.startsWith("fr/")
    ? "Apprendre l’anglais pour le travail et les opportunités professionnelles"
    : file.startsWith("en/")
      ? "Learn English for work, opportunity, and career growth."
      : "Mianara teny anglisy ho an’ny asa sy ny fandrosoana matihanina";
  assert(html.includes(approvedPositioning), `${file}: approved homepage positioning is missing`);
}


const formatPages = {
  fr: ["fr/index.html", "fr/mission.html", "fr/contact.html"],
  en: ["en/index.html", "en/mission.html", "en/contact.html"],
  mg: ["mg/index.html", "mg/iraka.html", "mg/fifandraisana.html"]
};
const formatPatterns = {
  fr: /en ligne et en présentiel à Toamasina/i,
  en: /online learning and in-person classes in Toamasina/i,
  mg: /en ligne sy mivantana eto Toamasina/i
};
for (const [language, files] of Object.entries(formatPages)) {
  for (const file of files) {
    const html = readFileSync(join(root, file), "utf8");
    assert(formatPatterns[language].test(html), `${file}: online and in-person delivery in Toamasina is missing`);
    assert(/early February 2027|début février 2027|fiandohan’ny Febroary 2027/i.test(html), `${file}: February 2027 cohort schedule is missing`);
  }
}

for (const file of ["fr/partenaires.html", "en/partners.html", "mg/mpiara-miombon-antoka.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert(/data-whatsapp-form="partner"/.test(html), `${file}: missing organization lead form`);
  assert(/data-event-submit="partner_lead"/.test(html), `${file}: missing organization conversion event`);
}

for (const file of ["fr/benevolat.html", "en/volunteer.html", "mg/asa-an-tsitrapo.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert(/data-whatsapp-form="volunteer"/.test(html), `${file}: missing volunteer application form`);
  assert(/data-event-submit="volunteer_apply"/.test(html), `${file}: missing volunteer conversion event`);
}

for (const file of ["fr/impact.html", "en/impact.html", "mg/fiantraikany.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert(/cadre de mesure|measurement framework|rafitra fandrefesana/i.test(html), `${file}: evidence-safe impact framework wording is missing`);
}

for (const file of ["fr/conditions.html", "en/terms.html", "mg/fepetra.html"]) {
  const html = readFileSync(join(root, file), "utf8");
  assert(!/(?:registered\s+(?:to|in the name of|under)|au\s+nom\s+de|enregistr(?:é|ée|és|ées)\s+au\s+nom|amin[’\']ny\s+anaran)/i.test(html), `${file}: payment-holder identity must not be public`);
}

const sharedScript = readFileSync(join(root, "assets/site-v2.js"), "utf8");
assert(!/deadlinePassed|2026-09-03T23:59:59/.test(sharedScript), "assets/site-v2.js: obsolete paid-registration deadline switch remains");

for (const file of ["fr/merci.html", "en/thank-you.html", "mg/misaotra.html"]) {
  assert(/name="robots"\s+content="noindex,\s*follow"/i.test(readFileSync(join(root, file), "utf8")), `${file}: thank-you page should be noindex`);
}

const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
assert((sitemap.match(/<url>/g) || []).length === 39, "sitemap.xml: expected 39 canonical URLs");
assert(!/<priority>|<changefreq>|2026-06-05/.test(sitemap), "sitemap.xml: stale or ignored metadata remains");
assert(existsSync(join(root, "404.html")), "Missing multilingual 404 page");

const aboutPages = { en: "about.html", fr: "a-propos.html", mg: "momba-anay.html" };
const aboutLabels = { en: "About Us", fr: "À propos", mg: "Momba anay" };
for (const path of primary) {
  const file = path.slice(root.length);
  const lang = file.slice(0, 2);
  const html = readFileSync(path, "utf8");
  const header = html.match(/<header\b[\s\S]*?<\/header>/i)?.[0] || "";
  assert(header.includes(`href="${aboutPages[lang]}">${aboutLabels[lang]}</a>`), `${file}: missing About Us navigation`);
  if (file === `${lang}/${aboutPages[lang]}`) {
    assert(header.includes(`class="active" aria-current="page" href="${aboutPages[lang]}"`), `${file}: About Us active state missing`);
    for (const [other, name] of Object.entries(aboutPages)) {
      assert(html.includes(`hreflang="${other}" href="https://allianceanglophone.mg/${other}/${name}"`), `${file}: missing About Us hreflang ${other}`);
      if (other !== lang) assert(header.includes(`href="../${other}/${name}"`), `${file}: wrong About Us language link`);
    }
    assert(!/name="robots"[^>]*noindex/i.test(html), `${file}: About Us must be indexable`);
  }
}
for (const [lang, name] of Object.entries(aboutPages)) {
  assert(existsSync(join(root, lang, name)), `Missing About Us page ${lang}/${name}`);
  assert(sitemap.includes(`<loc>https://allianceanglophone.mg/${lang}/${name}</loc>`), `Missing About Us sitemap URL ${lang}/${name}`);
}

const secondChanceNames = { en: "second-chance.html", fr: "seconde-chance.html", mg: "fahafahana-faharoa.html" };
const secondChanceLabels = { en: "Second Chance", fr: "Seconde chance", mg: "Fahafahana faharoa" };
for (const [lang, name] of Object.entries(secondChanceNames)) {
  const file = `${lang}/${name}`;
  const html = readFileSync(join(root, file), "utf8");
  const header = html.match(/<header\b[\s\S]*?<\/header>/i)?.[0] || "";
  assert(existsSync(join(root, file)), `Missing Second Chance page ${file}`);
  assert(header.includes(`href="${name}">${secondChanceLabels[lang]}</a>`), `${file}: missing Second Chance navigation`);
  assert(sitemap.includes(`<loc>https://allianceanglophone.mg/${file}</loc>`), `${file}: missing sitemap URL`);
  assert(html.includes("data-event=\"second_chance_applicant\""), `${file}: missing applicant contact action`);
  assert(html.includes("data-event=\"second_chance_sponsor\""), `${file}: missing sponsor contact action`);
  assert(/waiting list|liste d’attente|lisitra fiandrasana/i.test(html), `${file}: missing sponsorship waiting-list explanation`);
  assert(/prior (?:consent|agreement)|accord préalable|nanaiky/i.test(html), `${file}: missing privacy safeguard`);
}

const robots = readFileSync(join(root, "robots.txt"), "utf8");
assert(/^User-agent:\s*\*/m.test(robots), "robots.txt: missing universal crawler rule");
assert(/^Allow:\s*\/$/m.test(robots), "robots.txt: public crawling should be allowed");
assert(/^Sitemap:\s*https:\/\/allianceanglophone\.mg\/sitemap\.xml$/m.test(robots), "robots.txt: missing canonical sitemap URL");
assert(existsSync(join(root, "_headers")), "Missing production cache and security headers");

// Ensure the improved discovery path survives future rebuilds.
for (const [home, registration] of [["en/index.html","en/registration.html"],["fr/index.html","fr/inscription.html"],["mg/index.html","mg/fisoratana.html"]]) {
  const homeHtml = readFileSync(join(root, home), "utf8");
  const registrationHtml = readFileSync(join(root, registration), "utf8");
  assert((homeHtml.match(/class="aa-home-fees"/g) || []).length === 1, home + ": expected one prominent pricing link");
  assert((homeHtml.match(/class="aa-founder-card"/g) || []).length === 1, home + ": expected one founder card");
  assert(registrationHtml.includes('href="mailto:contact@allianceanglophone.mg"'), registration + ": missing email enquiry option");
}
assert(sharedScript.includes("aa-header-languages") && sharedScript.includes("aa-header-shortcuts"), "Missing visible language and desktop shortcuts");

// Verify co-founder order, profile photos, and American English identity.
for (const [about, home] of [["en/about.html","en/index.html"],["fr/a-propos.html","fr/index.html"],["mg/momba-anay.html","mg/index.html"]]) {
 const html=readFileSync(join(root,about),"utf8"), landing=readFileSync(join(root,home),"utf8");
 assert(html.indexOf("Will McHenry")>=0 && html.indexOf("Will McHenry")<html.indexOf("RANOELISON Dimbisoa Clarry"),about+": co-founders missing or misordered");
 assert(html.includes("bien-aime-fanomezantsoa-portrait-v1.webp") && html.includes("Florent Bien-Aimé"),about+": missing Bien-Aimé profile");
 assert(html.includes("will-mchenry-portrait-v1.webp"),about+": missing Will portrait");
 assert(landing.includes('class="aa-us-flag"') && landing.includes("will-mchenry-portrait-v1.webp"),home+": missing American English or founder visibility");
}
if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validation passed: ${primary.length} multilingual pages, local references, schemas, forms, sitemap, and 404 page.`);
