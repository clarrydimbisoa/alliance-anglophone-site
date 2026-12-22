import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const root = new URL("../", import.meta.url);
const config = {
  "en": {
    "home": "en/index.html",
    "reg": "en/registration.html",
    "pricing": "pricing.html",
    "about": "about.html",
    "fees": "View course fees and durations",
    "founder": "Meet our founder",
    "bio": "Ranoelison Dimbisoa Clarry brings more than 20 years of experience in language education, translation, interpretation, and professional communication.",
    "team": "Meet the founder and training team",
    "trust": "Enrollment information",
    "intro": "Choose the learning pathway that fits your goal.",
    "email": "Email us for guidance"
  },
  "fr": {
    "home": "fr/index.html",
    "reg": "fr/inscription.html",
    "pricing": "tarifs.html",
    "about": "a-propos.html",
    "fees": "Voir les tarifs et durées des formations",
    "founder": "Rencontrez notre fondateur",
    "bio": "Ranoelison Dimbisoa Clarry possède plus de 20 ans d’expérience dans l’enseignement des langues, la traduction, l’interprétation et la communication professionnelle.",
    "team": "Découvrir le fondateur et l’équipe pédagogique",
    "trust": "Informations sur les inscriptions",
    "intro": "Choisissez le parcours adapté à votre objectif.",
    "email": "Écrivez-nous pour être orienté"
  },
  "mg": {
    "home": "mg/index.html",
    "reg": "mg/fisoratana.html",
    "pricing": "saram-piofanana.html",
    "about": "momba-anay.html",
    "fees": "Jereo ny saram-piofanana sy ny faharetany",
    "founder": "Fantaro ny mpanorina",
    "bio": "Manana traikefa mihoatra ny 20 taona amin’ny fampianarana teny, fandikan-teny, fandikana am-bava ary fifandraisana matihanina i Ranoelison Dimbisoa Clarry.",
    "team": "Fantaro ny mpanorina sy ny ekipa mpampiofana",
    "trust": "Fampahalalana momba ny fisoratana",
    "intro": "Safidio ny programa mifanaraka amin’ny tanjonao.",
    "email": "Manorata aminay raha mila fanoroana"
  }
};
function updateHome(s,c){
 if(!s.includes('class="aa-home-fees"')) {
  s=s.replace(/(<div class="section-title"><h2>(?:Four clear pathways|Quatre parcours clairs|Lalana efatra mazava)<\/h2>)<p>[\s\S]*?<\/p>/,`$1<p>${c.intro}</p>`);
  s=s.replace(/(<div class="pathway-grid">[\s\S]*?<\/article><\/div>)(<\/section>)/,`$1<div class="aa-home-fees"><a class="btn btn-secondary" data-event="pricing_view" href="${c.pricing}">${c.fees}</a></div>$2`);
 }
 s=s.replace(/(<section class="trust-strip" aria-label=")[^"]+(">)/,`$1${c.trust}$2`);
 if(!s.includes('class="aa-founder-card"'))s=s.replace(/(<a class="btn btn-secondary" data-event="impact_view"[^>]*>[^<]+<\/a><\/div>)<aside class="trust-note">[\s\S]*?<\/aside>/,`$1<aside class="aa-founder-card"><img src="../assets/clarry-ranoelison-portrait-v1.webp" alt="Ranoelison Dimbisoa Clarry" width="104" height="104" loading="lazy" decoding="async"><div><h3>${c.founder}</h3><p>${c.bio}</p><a class="text-link" href="${c.about}">${c.team}</a></div></aside>`);
 return s;
}
function updateReg(s,c){
 return s.replace(/<li>Email\s*:\s*contact@allianceanglophone\.mg<\/li>/,`<li><a class="text-link" href="mailto:contact@allianceanglophone.mg">${c.email}: contact@allianceanglophone.mg</a></li>`);
}
for (const c of Object.values(config)) {
  for (const [path, transform] of [[c.home, updateHome], [c.reg, updateReg]]) {
    const file = new URL(path, root);
    writeFileSync(file, transform(readFileSync(file, "utf8"), c));
  }
}
console.log("Applied multilingual homepage and enquiry refinements.");

// Version shared assets so one-year cached files cannot mask changes.
const version = "20261222-1";
function versionAssets(s){return s.replace(/(assets\/(?:style-v2\.css|site-v2\.js))(?=["'])/g,`$1?v=${version}`)}
for (const language of ["en", "fr", "mg"]) {
  const directory = new URL(language + "/", root);
  for (const file of readdirSync(directory).filter(name => name.endsWith(".html"))) {
    const url = new URL(file, directory);
    writeFileSync(url, versionAssets(readFileSync(url, "utf8")));
  }
}
