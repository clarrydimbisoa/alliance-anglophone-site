import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const languageDirs = ["fr", "en", "mg"];
const htmlFiles = languageDirs.flatMap((dir) =>
  readdirSync(join(root, dir))
    .filter((file) => file.endsWith(".html"))
    .map((file) => `${dir}/${file}`)
);

const equivalents = {
  "index": { fr: "index.html", en: "index.html", mg: "index.html" },
  "programs": { fr: "programmes.html", en: "programs.html", mg: "programa.html" },
  "pricing": { fr: "tarifs.html", en: "pricing.html", mg: "saram-piofanana.html" },
  "about": { fr: "a-propos.html", en: "about.html", mg: "momba-anay.html" },
  "mission": { fr: "mission.html", en: "mission.html", mg: "iraka.html" },
  "impact": { fr: "impact.html", en: "impact.html", mg: "fiantraikany.html" },
  "partners": { fr: "partenaires.html", en: "partners.html", mg: "mpiara-miombon-antoka.html" },
  "volunteer": { fr: "benevolat.html", en: "volunteer.html", mg: "asa-an-tsitrapo.html" },
  "registration": { fr: "inscription.html", en: "registration.html", mg: "fisoratana.html" },
  "contact": { fr: "contact.html", en: "contact.html", mg: "fifandraisana.html" },
  secondChance: { fr: "seconde-chance.html", en: "second-chance.html", mg: "fahafahana-faharoa.html" },
  "thank-you": { fr: "merci.html", en: "thank-you.html", mg: "misaotra.html" },
  "privacy": { fr: "confidentialite.html", en: "privacy.html", mg: "tsiambaratelo.html" },
  "terms": { fr: "conditions.html", en: "terms.html", mg: "fepetra.html" }
};

const fileToPage = new Map();
for (const [page, versions] of Object.entries(equivalents)) {
  for (const [language, file] of Object.entries(versions)) {
    fileToPage.set(`${language}/${file}`, page);
  }
}

const heroForPage = {
  index: "hero-home-v2.webp",
  programs: "hero-programs-v1.webp",
  pricing: "hero-options-v1.webp",
  about: "hero-mission-v1.webp",
  mission: "hero-mission-v1.webp",
  impact: "hero-impact-v1.webp",
  partners: "hero-contact-v1.webp",
  volunteer: "hero-volunteer-v1.webp",
  registration: "hero-registration-v1.webp",
  contact: "hero-contact-v1.webp",
  secondChance: "hero-home-v2.webp",
  "thank-you": "hero-thankyou-v1.webp",
  privacy: "hero-contact-v1.webp",
  terms: "hero-contact-v1.webp"
};

const socialForPage = {
  index: "social-preview-home-v2.jpg",
  programs: "social-preview-programs-v1.jpg",
  pricing: "social-preview-options-v1.jpg",
  about: "social-preview-mission-v1.jpg",
  mission: "social-preview-mission-v1.jpg",
  impact: "social-preview-impact-v1.jpg",
  partners: "social-preview-contact-v1.jpg",
  volunteer: "social-preview-volunteer-v1.jpg",
  registration: "social-preview-registration-v1.jpg",
  contact: "social-preview-contact-v1.jpg",
  secondChance: "social-preview-options-v1.jpg",
  "thank-you": "social-preview-thankyou-v1.jpg",
  privacy: "social-preview-contact-v1.jpg",
  terms: "social-preview-contact-v1.jpg"
};

const scheduleFooter = {
  fr: "Anglais pratique pour les études, le travail et la communication professionnelle. Cours en ligne et en présentiel à Toamasina ; nouvelles cohortes dès début février 2027, puis au début de chaque mois.",
  en: "Practical English for study, work, and professional communication. Online learning and in-person classes in Toamasina; new cohorts from early February 2027, then at the beginning of each month.",
  mg: "Anglisy azo ampiasaina amin’ny fianarana, asa ary fifandraisana matihanina. Misy fampianarana en ligne sy mivantana eto Toamasina ; manomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo."
};

const footerLabels = {
  fr: { privacy: "Confidentialité", terms: "Paiement et conditions", contact: "Contact", facebook: "Facebook — Alliance Anglophone" },
  en: { privacy: "Privacy", terms: "Payment and terms", contact: "Contact", facebook: "Facebook — Alliance Anglophone" },
  mg: { privacy: "Tsiambaratelo", terms: "Fandoavam-bola sy fepetra", contact: "Fifandraisana", facebook: "Facebook — Alliance Anglophone" }
};

const navLabels = {
  fr: { index: "Accueil", programs: "Programmes", pricing: "Tarifs", about: "À propos", mission: "Mission", impact: "Impact", partners: "Organisations", volunteer: "Bénévolat", registration: "Inscription", secondChance: "Seconde chance", contact: "Contact" },
  en: { index: "Home", programs: "Programs", pricing: "Pricing", about: "About Us", mission: "Mission", impact: "Impact", partners: "Organizations", volunteer: "Volunteer", registration: "Registration", secondChance: "Second Chance", contact: "Contact" },
  mg: { index: "Fandraisana", programs: "Programa", pricing: "Saram-piofanana", about: "Momba anay", mission: "Iraka", impact: "Fiantraikany", partners: "Organisation", volunteer: "Asa an-tsitrapo", registration: "Fisoratana", secondChance: "Fahafahana faharoa", contact: "Fifandraisana" }
};

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function getMeta(content, name) {
  const match = content.match(new RegExp(`<meta\\s+name=["']${name}["']\\s+content=["']([^"']*)["']`, "i"));
  return match?.[1] || "";
}

function getTitle(content) {
  return content.match(/<title>([\s\S]*?)<\/title>/i)?.[1].replace(/\s+/g, " ").trim() || "Alliance Anglophone";
}

function addOrReplaceSocialMeta(content, file, page, language) {
  const title = escapeAttribute(getTitle(content));
  const description = escapeAttribute(getMeta(content, "description"));
  const canonical = `https://allianceanglophone.mg/${file}`;
  const image = `https://allianceanglophone.mg/assets/${socialForPage[page]}`;
  const locale = { fr: "fr_FR", en: "en_US", mg: "mg_MG" }[language];
  const block = `\n  <!-- Social sharing metadata -->\n  <meta property="og:title" content="${title}">\n  <meta property="og:description" content="${description}">\n  <meta property="og:type" content="website">\n  <meta property="og:url" content="${canonical}">\n  <meta property="og:image" content="${image}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="${title}">\n  <meta property="og:site_name" content="Alliance Anglophone">\n  <meta property="og:locale" content="${locale}">\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:title" content="${title}">\n  <meta name="twitter:description" content="${description}">\n  <meta name="twitter:image" content="${image}">\n`;

  content = content.replace(/\s*<!-- Open Graph:[\s\S]*?<meta name="twitter:image:alt"[\s\S]*?>\s*/i, "\n");
  content = content.replace(/\s*<!-- Social sharing metadata -->[\s\S]*?<meta name="twitter:image"[^>]*>\s*/i, "\n");
  return content.replace("</head>", `${block}</head>`);
}

function addHeadAssets(content, page) {
  const hero = heroForPage[page];
  const tags = `\n  <link rel="icon" type="image/png" sizes="32x32" href="../assets/favicon-32.png">\n  <link rel="apple-touch-icon" sizes="180x180" href="../assets/apple-touch-icon.png">\n  <link rel="preload" as="image" href="../assets/${hero}" fetchpriority="high">\n`;
  if (!content.includes("favicon-32.png")) content = content.replace("</head>", `${tags}</head>`);
  return content;
}

function addCanonicalAndAlternates(content, file, page) {
  const canonical = `https://allianceanglophone.mg/${file}`;
  const versions = equivalents[page];
  const block = ["fr", "en", "mg"].map((lang) => `  <link rel="alternate" hreflang="${lang}" href="https://allianceanglophone.mg/${lang}/${versions[lang]}">`).join("\n");

  if (/<link\s+rel="canonical"/i.test(content)) {
    content = content.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, `<link rel="canonical" href="${canonical}">`);
  } else {
    content = content.replace("</head>", `  <link rel="canonical" href="${canonical}">\n</head>`);
  }

  content = content.replace(/\s*<link\s+rel="alternate"\s+hreflang="(?:fr|en|mg|x-default)"[^>]*>\s*/gi, "\n");
  content = content.replace("</head>", `${block}\n  <link rel="alternate" hreflang="x-default" href="https://allianceanglophone.mg/fr/${versions.fr}">\n</head>`);
  return content;
}

function updateLanguageLinks(content, language, page) {
  const versions = equivalents[page];
  if (!versions) return content;
  const hrefFor = (target) => target === language ? versions[target] : `../${target}/${versions[target]}`;
  for (const [target, flag] of [["fr", "fr"], ["en", "us"], ["mg", "mg"]]) {
    const pattern = new RegExp(`<a\\s+href="[^"]*"([^>]*)><img\\s+src="\\.\\.\/assets\/flag-${flag}-v2\\.svg"`, "g");
    content = content.replace(pattern, `<a href="${hrefFor(target)}"$1><img src="../assets/flag-${flag}-v2.svg"`);
  }
  return content;
}

function standardizePrimaryNavigation(content, language, page) {
  const labels = navLabels[language];
  const pages = ["index", "about", "programs", "pricing", "mission", "impact", "partners", "volunteer", "registration", "secondChance", "contact"];
  const links = pages.map((target) => {
    const active = page === target ? ' class="active" aria-current="page"' : "";
    return `<a${active} href="${equivalents[target][language]}">${labels[target]}</a>`;
  });
  const languageNames = {
    fr: { fr: "Français", en: "French", mg: "Frantsay" },
    en: { fr: "Anglais", en: "English", mg: "Anglisy" },
    mg: { fr: "Malgache", en: "Malagasy", mg: "Malagasy" }
  };
  const languageSwitcherLabels = {
    fr: "Choisir une autre langue",
    en: "Choose another language",
    mg: "Misafidiana fiteny hafa"
  };
  const flags = { fr: "fr", en: "us", mg: "mg" };
  const alternativeLanguages = ["fr", "en", "mg"].filter((target) => target !== language);
  const languageLinks = alternativeLanguages.map((target) => {
    const href = `../${target}/${equivalents[page][target]}`;
    const name = languageNames[target][language];
    return `<a href="${href}" lang="${target}" hreflang="${target}" aria-label="${name}" title="${name}"><img src="../assets/flag-${flags[target]}-v2.svg" alt="" class="flag-icon" width="24" height="16"></a>`;
  });
  const languageSwitcher = `<div class="language-switcher" aria-label="${languageSwitcherLabels[language]}">\n        ${languageLinks.join("\n        ")}\n      </div>`;
  const label = { fr: "Navigation principale", en: "Primary navigation", mg: "Fitetezana lehibe" }[language];
  const nav = `<nav aria-label="${label}">\n      ${[languageSwitcher, ...links].join("\n      ")}\n    </nav>`;
  return content.replace(/(<header\s+class="topbar"[\s\S]*?)<nav[^>]*>[\s\S]*?<\/nav>([\s\S]*?<\/header>)/i, `$1${nav}$2`);
}

function updateFooter(content, language) {
  const files = equivalents;
  const labels = footerLabels[language];
  const facebook = "https://www.facebook.com/AllianceAnglophoneMG";
  content = content.replace(/<p>© 2026 Alliance Anglophone\.[\s\S]*?<\/p>/, `<p>© 2026 Alliance Anglophone. ${scheduleFooter[language]}</p>`);
  content = content.replace(/\s*<p>\s*<a href="https:\/\/www\.facebook\.com\/[^\"]+"[\s\S]*?<\/p>/i, "");
  if (!content.includes('class="footer-links"')) {
    const contactFile = files.contact[language];
    const links = `\n    <nav class="footer-links" aria-label="${labels.contact}">\n      <a href="${files.privacy[language]}">${labels.privacy}</a>\n      <a href="${files.terms[language]}">${labels.terms}</a>\n      <a href="${contactFile}">${labels.contact}</a>\n      <a href="${facebook}" target="_blank" rel="noopener noreferrer">${labels.facebook}</a>\n    </nav>\n`;
    content = content.replace("</footer>", `${links}</footer>`);
  }
  return content;
}


function updatePublicClassInformation(content, language, page) {
  if (page === "mission") {
    const copy = {
      en: `<section class="section-white"><div class="section-title"><h2>Learning formats and cohort schedule</h2><p>Alliance Anglophone offers online learning opportunities and in-person classes in Toamasina. New cohorts start in early February 2027, then at the beginning of each month. Registration requests are open year-round; each place, timetable, amount and applicable terms are confirmed in writing.</p></div><div class="two-col"><div class="impact-box"><h3>Online learning</h3><p>Learn through scheduled online sessions and guided practice, with programme details confirmed before enrolment.</p><a class="btn btn-primary" href="programs.html">Explore programs</a></div><div class="impact-box"><h3>In-person classes in Toamasina</h3><p>Attend face-to-face training in Toamasina. Programme availability, venue details and timetable are confirmed directly with each applicant before enrolment.</p><a class="btn btn-secondary" href="registration.html">Request a place</a></div></div></section>`,
      fr: `<section class="section-white"><div class="section-title"><h2>Formats d’apprentissage et calendrier des cohortes</h2><p>Alliance Anglophone propose des possibilités d’apprentissage en ligne et des cours en présentiel à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Les demandes d’inscription sont ouvertes toute l’année ; chaque place, horaire, montant et condition applicable est confirmé par écrit.</p></div><div class="two-col"><div class="impact-box"><h3>Apprentissage en ligne</h3><p>Apprenez grâce à des séances en ligne organisées et à des activités de pratique guidée. Les détails du programme sont confirmés avant l’inscription.</p><a class="btn btn-primary" href="programmes.html">Voir les programmes</a></div><div class="impact-box"><h3>Cours en présentiel à Toamasina</h3><p>Suivez une formation en face à face à Toamasina. La disponibilité du programme, les informations relatives au lieu et les horaires sont confirmés directement avec chaque candidat avant l’inscription.</p><a class="btn btn-secondary" href="inscription.html">Demander une place</a></div></div></section>`,
      mg: `<section class="section-white"><div class="section-title"><h2>Fomba fianarana sy fandaharam-potoanan’ny cohorte</h2><p>Manolotra fampianarana en ligne sy fampianarana mivantana eto Toamasina ny Alliance Anglophone. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misokatra mandritra ny taona ny fangatahana fisoratana ; hamafisina an-tsoratra ny toerana, ora, vola ary fepetra ampiharina.</p></div><div class="two-col"><div class="impact-box"><h3>Fampianarana en ligne</h3><p>Mianara amin’ny alalan’ny lesona en ligne voalahatra sy fanazaran-tena tari-dalana. Hamafisina alohan’ny fisoratana ny antsipirian’ny programa.</p><a class="btn btn-primary" href="programa.html">Hijery ny programa</a></div><div class="impact-box"><h3>Fampianarana mivantana eto Toamasina</h3><p>Afaka manaraka fiofanana mifanatrika eto Toamasina ianao. Hamafisina mivantana amin’ny mpangataka tsirairay alohan’ny fisoratana ny fisian’ny programa, ny antsipirian’ny toerana ary ny ora.</p><a class="btn btn-secondary" href="fisoratana.html">Hangataka toerana</a></div></div></section>`
    }[language];
    const heading = { en: "Current development status", fr: "Situation actuelle du projet", mg: "Toetry ny tetikasa amin’izao fotoana izao" }[language];
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`<section class="section-white">\\s*<div class="section-title">\\s*<h2>${escaped}<\\/h2>[\\s\\S]*?<\\/section>`, "i");
    content = content.replace(pattern, copy);
  }

  if (page === "contact") {
    const copy = {
      en: `<section><div class="two-col"><div><h2>Direct contact</h2><p>WhatsApp: +261 34 920 1200<br>Email: contact@allianceanglophone.mg<br>Toamasina, Madagascar</p></div><aside class="trust-note"><strong>Learning formats and cohorts</strong><p>Online learning and in-person classes are available in Toamasina. New cohorts start in early February 2027, then at the beginning of each month. Registration is open year-round; programme details and venue information are confirmed directly before enrolment.</p></aside></div></section>`,
      fr: `<section><div class="two-col"><div><h2>Contact direct</h2><p>WhatsApp : +261 34 920 1200<br>Email : contact@allianceanglophone.mg<br>Toamasina, Madagascar</p></div><aside class="trust-note"><strong>Formats de formation et cohortes</strong><p>Des cours en ligne et en présentiel sont proposés à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Les inscriptions sont ouvertes toute l’année ; les détails du programme et du lieu sont confirmés directement avant l’inscription.</p></aside></div></section>`,
      mg: `<section><div class="two-col"><div><h2>Fifandraisana mivantana</h2><p>WhatsApp: +261 34 920 1200<br>Email: contact@allianceanglophone.mg<br>Toamasina, Madagasikara</p></div><aside class="trust-note"><strong>Fomba fianarana sy cohorte</strong><p>Misy fampianarana en ligne sy mivantana eto Toamasina. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misokatra mandritra ny taona ny fisoratana ; hamafisina mivantana alohan’ny fisoratana ny antsipirian’ny programa sy ny toerana.</p></aside></div></section>`
    }[language];
    const heading = { en: "Direct contact", fr: "Contact direct", mg: "Fifandraisana mivantana" }[language];
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`<section>\\s*<div class="two-col">\\s*<div><h2>${escaped}<\\/h2>[\\s\\S]*?<\\/section>`, "i");
    content = content.replace(pattern, copy);
  }

  if (page === "mission") {
    const labels = {
      en: "Explore the Second Chance channel",
      fr: "Découvrir le dispositif Seconde chance",
      mg: "Hijery ny sehatra Fahafahana faharoa"
    };
    const headings = {
      en: "Social Reintegration and Second-Chance Employability",
      fr: "Réinsertion sociale et employabilité de seconde chance",
      mg: "Réinsertion sociale sy fahafahana faharoa amin’ny asa"
    };
    const start = content.indexOf(`<h2>${headings[language]}</h2>`);
    if (start >= 0) {
      const end = content.indexOf("</section>", start);
      if (end >= 0 && !content.slice(start, end).includes(language === "fr" ? "seconde-chance.html" : language === "mg" ? "fahafahana-faharoa.html" : "second-chance.html")) {
        const link = `<p><a class="btn btn-primary" href="${language === "fr" ? "seconde-chance.html" : language === "mg" ? "fahafahana-faharoa.html" : "second-chance.html"}">${labels[language]}</a></p>`;
        content = content.slice(0, end) + link + content.slice(end);
      }
    }
  }

  if (page === "thank-you") {
    const replacements = {
      en: "New cohorts start in early February 2027, then at the beginning of each month. Online learning and in-person classes are available in Toamasina. You can continue exploring our programs or contact us directly if you need information.",
      fr: "Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Des cours en ligne et en présentiel sont proposés à Toamasina. Vous pouvez continuer à consulter nos programmes ou nous contacter directement pour toute information.",
      mg: "Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misy fampianarana en ligne sy mivantana eto Toamasina. Afaka manohy mijery ny programa ianao na mifandray mivantana aminay raha mila fanazavana."
    }[language];
    content = content.replace(/New online cohorts begin on the first Monday of every month\.[\s\S]*?programs\s*or contact us directly if you need urgent information\./i, replacements);
    content = content.replace(/Les nouvelles cohortes en ligne commencent le premier lundi de chaque mois\.[\s\S]*?programmes\s*ou nous contacter directement si vous avez besoin d’une information urgente\./i, replacements);
    content = content.replace(/Manomboka amin’ny Alatsinainy voalohany amin’ny volana ny cohorte vaovao en ligne\.[\s\S]*?programa\s*na mifandray mivantana aminay raha mila fanazavana maika\./i, replacements);
    content = content.replace(/Mbola eo am-panomanana ny cours en ligne\.[\s\S]*?programa ianao\s*na mifandray aminay mivantana raha mila fanazavana maika\./i, replacements);
  }
  return content;
}

function addTransparencySection(content, language, page) {
  if (page !== "mission" || content.includes("transparency-section")) return content;
  const copy = {
    fr: {
      title: "Équipe et transparence",
      body: "Alliance Anglophone ne publie un profil individuel qu’après vérification de l’expérience présentée et accord de la personne concernée. Avant toute inscription confirmée, l’apprenant peut demander l’identité et le rôle de son contact pédagogique, les objectifs du programme, le calendrier, le tarif et les conditions applicables.",
      points: ["Profils et qualifications vérifiés avant publication", "Responsable du programme identifié lors de la confirmation", "Aucun témoignage ni résultat chiffré publié sans élément vérifiable"]
    },
    en: {
      title: "Team and transparency",
      body: "Alliance Anglophone publishes an individual profile only after the stated experience has been verified and the person has agreed. Before a registration is confirmed, a learner may request the name and role of the learning contact, program objectives, timetable, price, and applicable terms.",
      points: ["Profiles and qualifications verified before publication", "Program contact identified in the confirmation", "No testimonial or numerical result published without verifiable evidence"]
    },
    mg: {
      title: "Ekipa sy mangarahara",
      body: "Ny Alliance Anglophone dia mamoaka profil olona iray rehefa voamarina ny traikefa voalaza ary nanaiky ilay olona. Alohan’ny hanamafisana ny fisoratana dia afaka mangataka ny anarana sy andraikitry ny mpifandray pedagogika, ny tanjon’ny programa, ora, vidiny ary fepetra ampiharina ny mpianatra.",
      points: ["Hamarininay ny profil sy qualification alohan’ny hamoahana azy", "Ho fantatra ao amin’ny fanamafisana ny tompon’andraikitry ny programa", "Tsy hamoaka témoignage na vokatra isa raha tsy misy porofo azo hamarinina"]
    }
  }[language];
  const section = `\n    <section class="section-white transparency-section">\n      <div class="section-title"><h2>${copy.title}</h2><p>${copy.body}</p></div>\n      <div class="trust-note"><ul>${copy.points.map((point) => `<li>${point}</li>`).join("")}</ul></div>\n    </section>\n`;
  return content.replace("</main>", `${section}</main>`);
}

for (const file of htmlFiles) {
  const language = file.slice(0, 2);
  const page = fileToPage.get(file);
  if (!page) continue;
  const path = join(root, file);
  let content = readFileSync(path, "utf8");

  content = content
    .replaceAll("../assets/style.css", "../assets/style-v2.css")
    .replaceAll("../assets/mobile-nav.js", "../assets/site-v2.js")
    .replaceAll("../assets/logo.JPG", "../assets/logo-v2.webp")
    .replaceAll("../assets/flag-fr.png", "../assets/flag-fr-v2.svg")
    .replaceAll("../assets/flag-us.png", "../assets/flag-us-v2.svg")
    .replaceAll("../assets/flag-mg.png", "../assets/flag-mg-v2.svg")
    .replaceAll("https://www.facebook.com/EnglishSkillsBooster", "https://www.facebook.com/AllianceAnglophoneMG")
    .replaceAll("Facebook - English Skills Booster", "Facebook — Alliance Anglophone");

  content = content
    .replaceAll("https://allianceanglophone.mg/assets/logo.JPG", "https://allianceanglophone.mg/assets/logo-v2.webp")
    .replaceAll("Online classes are currently being prepared and are expected to open soon.", "Online courses are organised by scheduled cohort.")
    .replaceAll("Online classes are currently being prepared. You can continue exploring our programs", "Online courses are organised by scheduled cohort. You can continue exploring our programs")
    .replaceAll("Online classes are being prepared and are expected to open soon.", "Online courses are organised by scheduled cohort.")
    .replaceAll("Online classes are being prepared and may open soon.", "Online courses are organised by scheduled cohort.")
    .replaceAll("Online classes begin on 7 September 2026.", "Online courses are organised by scheduled cohort.")
    .replaceAll("The first online cohort starts on 7 September 2026. You can continue exploring our programs", "Online courses are organised by scheduled cohort. You can continue exploring our programs")
    .replaceAll("Online classes:</strong> opening soon", "Online classes:</strong> organised by scheduled cohort")
    .replaceAll("Online classes:</strong> begin on 7 September 2026", "Online classes:</strong> organised by scheduled cohort")
    .replaceAll("Alliance Anglophone prépare actuellement ses programmes d’anglais en ligne.", "Alliance Anglophone organise ses cours en ligne par cohortes planifiées.")
    .replaceAll("Les cours en ligne sont actuellement en préparation et devraient ouvrir prochainement.", "Les cours en ligne sont organisés par cohortes planifiées.")
    .replaceAll("Les cours en ligne sont actuellement en préparation. Vous pouvez continuer à consulter nos programmes", "Les cours en ligne sont organisés par cohortes planifiées. Vous pouvez continuer à consulter nos programmes")
    .replaceAll("Alliance Anglophone prépare actuellement son offre de formation en ligne.", "Alliance Anglophone organise ses formations en ligne par cohortes planifiées.")
    .replaceAll("Les cours en ligne sont en préparation et devraient ouvrir prochainement.", "Les cours en ligne sont organisés par cohortes planifiées.")
    .replaceAll("Alliance Anglophone lance sa première cohorte d’anglais général en ligne le 7 septembre 2026.", "Alliance Anglophone organise ses cours d’anglais en ligne par cohortes planifiées.")
    .replaceAll("Alliance Anglophone lance sa première cohorte de formation en ligne le 7 septembre 2026.", "Alliance Anglophone organise ses formations en ligne par cohortes planifiées.")
    .replaceAll("La première cohorte de cours en ligne commence le 7 septembre 2026.", "Les cours en ligne sont organisés par cohortes planifiées.")
    .replaceAll("La première cohorte en ligne commence le 7 septembre 2026. Vous pouvez continuer à consulter nos programmes", "Les cours en ligne sont organisés par cohortes planifiées. Vous pouvez continuer à consulter nos programmes")
    .replaceAll("Mbola eo am-panomanana ny cours en ligne ary kasaina hisokatra tsy ho ela.", "Cohorte voalahatra no anaovana ny cours en ligne.")
    .replaceAll("Cours en ligne :</strong> ho avy tsy ho ela", "Cours en ligne :</strong> atao amin’ny cohorte voalahatra")
    .replaceAll("Toetry ny fiofanana :</strong> mbola eo am-panomanana ny cours en ligne ary kasaina hisokatra tsy ho ela.", "Toetry ny fiofanana :</strong> atao amin’ny cohorte voalahatra ny cours en ligne.")
    .replaceAll("Manomboka ny 7 Septambra 2026 ny cours en ligne.", "Cohorte voalahatra no anaovana ny cours en ligne.")
    .replaceAll("Cours en ligne :</strong> manomboka ny 7 Septambra 2026", "Cours en ligne :</strong> atao amin’ny cohorte voalahatra")
    .replaceAll("Toetry ny fiofanana :</strong> misokatra ny fisoratana ary manomboka ny 7 Septambra 2026 ny cours en ligne.", "Toetry ny fiofanana :</strong> atao amin’ny cohorte voalahatra ny cours en ligne.");

  content = content
    .replaceAll("Alliance Anglophone is currently preparing its online learning offer.", "Alliance Anglophone offers online learning and in-person classes in Toamasina, with new cohorts from early February 2027 and at the beginning of each month thereafter.")
    .replaceAll("Alliance Anglophone is currently preparing its online English programs.", "Alliance Anglophone offers online learning and in-person classes in Toamasina, with new cohorts from early February 2027 and at the beginning of each month thereafter.")
    .replaceAll("Online courses are organised by scheduled cohort.", "New cohorts start in early February 2027, then at the beginning of each month; online learning and in-person classes are available in Toamasina.")
    .replaceAll("Online classes:</strong> organised by scheduled cohort", "Classes:</strong> online learning and in-person classes in Toamasina; new cohorts from early February 2027, then at the beginning of each month")
    .replaceAll("Alliance Anglophone organise ses formations en ligne par cohortes planifiées.", "Alliance Anglophone propose des cours en ligne et en présentiel à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois.")
    .replaceAll("Alliance Anglophone organise ses cours d’anglais en ligne par cohortes planifiées.", "Alliance Anglophone propose des cours en ligne et en présentiel à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois.")
    .replaceAll("Les cours en ligne sont organisés par cohortes planifiées.", "Les cours en ligne et en présentiel sont proposés à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois.")
    .replaceAll("Cours en ligne :</strong> bientôt disponibles", "Cours :</strong> en ligne et en présentiel à Toamasina ; nouvelles cohortes dès début février 2027, puis au début de chaque mois")
    .replaceAll("Alliance Anglophone dia manomana ny fiofanana en ligne amin’izao fotoana izao.", "Manolotra fampianarana en ligne sy mivantana eto Toamasina ny Alliance Anglophone. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo.")
    .replaceAll("Alliance Anglophone dia manomana ny programa teny anglisy an-tserasera.", "Manolotra fampianarana anglisy en ligne sy mivantana eto Toamasina ny Alliance Anglophone. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo.")
    .replaceAll("Cohorte voalahatra no anaovana ny cours en ligne.", "Misy fampianarana en ligne sy mivantana eto Toamasina. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo.")
    .replaceAll("Cours en ligne :</strong> atao amin’ny cohorte voalahatra", "Fampianarana :</strong> en ligne sy mivantana eto Toamasina ; cohorte vaovao manomboka amin’ny fiandohan’ny Febroary 2027, ary amin’ny fiandohan’ny volana manaraka avy eo");

  content = content.replace(/<img src="\.\.\/assets\/logo-v2\.webp" alt="([^"]*)">/g, '<img src="../assets/logo-v2.webp" alt="$1" width="56" height="56" decoding="async">');
  content = content.replace(/<a([^>]*target="_blank"(?![^>]*\brel=)[^>]*)>/g, '<a$1 rel="noopener noreferrer">');
  content = updateLanguageLinks(content, language, page);
  content = standardizePrimaryNavigation(content, language, page);
  content = updateFooter(content, language);
  content = updatePublicClassInformation(content, language, page);
  content = addTransparencySection(content, language, page);
  content = addHeadAssets(content, page);
  content = addCanonicalAndAlternates(content, file, page);
  content = addOrReplaceSocialMeta(content, file, page, language);

  writeFileSync(path, content);
}

console.log(`Updated ${htmlFiles.filter((file) => fileToPage.has(file)).length} multilingual pages.`);
