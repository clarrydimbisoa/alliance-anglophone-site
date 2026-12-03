import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const whatsapp = (message) => `https://wa.me/261349201200?text=${encodeURIComponent(message)}`;

const copy = {
  en: {
    file: "en/second-chance.html", registration: "en/registration.html", partners: "en/partners.html",
    title: "Second Chance | Learning and career opportunities | Alliance Anglophone",
    description: "A confidential assessment pathway for people who face financial barriers to training, with adapted learning options and voluntary sponsorship routes.",
    kicker: "Access · Opportunity · Support",
    heading: "Second Chance: a pathway to learning and career opportunity",
    intro: "Everyone should have a fair opportunity to build skills and pursue a better future. If the published training fees are beyond your current means, you can request an individual, confidential assessment. Our published prices remain unchanged; this channel helps us identify a realistic learning or sponsorship pathway.",
    applicantCta: "Request a confidential assessment", sponsorCta: "Discuss supporting a learner", sponsorJump: "Explore sponsorship options",
    note: "A request is not a confirmed place or a promise of sponsorship. Any programme, contribution, support arrangement, and start date must be confirmed in writing.",
    whyTitle: "Who can use this channel?", why: "The Second Chance channel is open to individuals from any social background who are experiencing financial difficulty and want to pursue relevant training. You do not need to fit a particular category to start a conversation.",
    processTitle: "How the process works", processLead: "Every request is considered individually. The aim is to identify a suitable and realistic route—not to make assumptions about someone's circumstances.",
    steps: [
      ["1. Start a conversation", "Tell us about your learning or career goal and, as far as you are comfortable, what you could realistically contribute."],
      ["2. Confidential assessment", "Our team reviews your goals, motivation, programme fit, financial capacity and relevant circumstances. We may ask for additional information privately if it is genuinely needed."],
      ["3. Receive an orientation", "We may recommend a suitable programme or learning arrangement that matches your goals and means, subject to availability and written confirmation."],
      ["4. Consider sponsorship", "If the regular or adapted route is still not affordable, you may choose to join the sponsorship waiting list. Your agreement is required." ]
    ],
    pathwayTitle: "Possible learning and support pathways",
    pathwayOneTitle: "A programme suited to your means", pathwayOne: "If you can contribute something toward training, we can discuss an appropriate programme, module or learning arrangement that fits your goals and current capacity. The published price list remains the standard reference; any individual arrangement is confirmed in writing before enrolment.",
    pathwayTwoTitle: "The sponsorship waiting list", pathwayTwo: "If you cannot currently afford a suitable programme, and you agree, your application may be considered for the sponsorship waiting list. Placement depends on the assessment, programme fit and the support available. Joining the list does not guarantee sponsorship or an immediate start.",
    sponsorTitle: "Two voluntary ways to support a learner", sponsorLead: "Sponsors are free to decide whether, whom and how they wish to support. There is no obligation to sponsor, and every arrangement must be agreed before training begins.",
    directTitle: "1. Support a particular applicant", direct: "A private sponsor may choose to support a particular applicant. The applicant's consent, the training place, the amount or scope of support, timing and practical arrangements should be agreed with the relevant parties and confirmed in writing before enrolment.",
    poolTitle: "2. Contribute through Alliance Anglophone", pooled: "A sponsor may instead contribute to Alliance Anglophone so that the team can identify a suitable applicant from the consent-based waiting list. The match will consider the applicant's needs, readiness, programme fit and the funds available. A sponsor may discuss preferred areas of support with the team.",
    examplesTitle: "Illustrative situations", examplesLead: "These examples help explain the channel. They are not rigid eligibility categories, and no personal circumstance automatically guarantees sponsorship.",
    examples: [
      ["An orphan or a young person with no financial support", "A young person who has no reliable means to pay may request an assessment and, if suitable, agree to be considered for sponsorship."],
      ["A widow seeking a new career opportunity", "A widow who wants to develop skills or return to employment may request an assessment for an adapted pathway or sponsorship consideration."],
      ["A young adult without family support", "A motivated young adult who is managing without family financial support may be assessed for a suitable learning route."],
      ["An adult or young adult with limited means", "Someone who can contribute only part of the cost may be oriented toward an appropriate programme or learning arrangement."],
      ["Anyone who chooses to wait for support", "An applicant facing financial difficulty may, after assessment and with their agreement, join the sponsorship waiting list." ]
    ],
    safeguardsTitle: "Fairness, dignity and confidentiality",
    safeguards: [
      "Each request is reviewed individually, respectfully and confidentially.",
      "Family or social circumstances may be relevant, but they do not automatically determine the outcome.",
      "No applicant is presented to a potential sponsor, or identified publicly, without their prior agreement.",
      "Applicants are not required to publish or share personal stories on social media.",
      "Sponsorship depends on suitable opportunities and available funds; it is not guaranteed.",
      "Second Chance is a pathway to access training and career development, not a general cash-assistance programme."
    ],
    closingTitle: "Your circumstances should not stop you from asking about a learning opportunity.",
    closing: "Start with a confidential conversation. We will listen, assess your situation and explain the options that may be available.",
    applicantMessage: "Hello Alliance Anglophone,\n\nI would like to request a confidential Second Chance assessment. My learning or career goal is [briefly describe]. I would like to discuss what I can realistically contribute and which pathway may be suitable. Please let me know the next steps. I understand that an assessment does not guarantee sponsorship.",
    sponsorMessage: "Hello Alliance Anglophone,\n\nI would like to discuss supporting a learner through the Second Chance channel. Please explain the options for supporting a particular applicant directly or contributing to Alliance Anglophone to support a suitable applicant from the waiting list.",
    regTitle: "Financial circumstances should not close the door to learning", regText: "If the standard fees are beyond your current means, request a confidential assessment. We can discuss a suitable learning pathway or, with your agreement, consideration for the sponsorship waiting list.", regLink: "Explore the Second Chance channel",
    partnerTitle: "Help make a learning opportunity possible", partnerText: "You can support a particular applicant directly or contribute through Alliance Anglophone to help a suitable learner from the waiting list.", partnerLink: "Explore learner sponsorship"
  },
  fr: {
    file: "fr/seconde-chance.html", registration: "fr/inscription.html", partners: "fr/partenaires.html",
    title: "Seconde chance | Formation et opportunités professionnelles | Alliance Anglophone",
    description: "Un parcours d’évaluation confidentielle pour les personnes confrontées à des difficultés financières, avec des options de formation adaptées et un dispositif de parrainage volontaire.",
    kicker: "Accès · Opportunités · Soutien",
    heading: "Seconde chance : un parcours vers la formation et les opportunités professionnelles",
    intro: "Chacun devrait pouvoir bénéficier d’une possibilité équitable de développer ses compétences et de construire son avenir. Si les tarifs publiés dépassent vos moyens actuels, vous pouvez demander une évaluation individuelle et confidentielle. Nos tarifs publics restent inchangés ; ce dispositif permet d’identifier un parcours de formation ou de parrainage réaliste.",
    applicantCta: "Demander une évaluation confidentielle", sponsorCta: "Discuter d’un soutien à un apprenant", sponsorJump: "Découvrir les possibilités de parrainage",
    note: "Une demande ne constitue ni une inscription confirmée ni une promesse de parrainage. Tout programme, contribution, dispositif de soutien et date de début doit être confirmé par écrit.",
    whyTitle: "Qui peut utiliser ce dispositif ?", why: "Le dispositif Seconde chance est ouvert aux personnes de toutes les catégories sociales qui rencontrent des difficultés financières et souhaitent suivre une formation pertinente. Il n’est pas nécessaire d’appartenir à une catégorie particulière pour engager la discussion.",
    processTitle: "Comment se déroule la démarche ?", processLead: "Chaque demande est examinée individuellement. L’objectif est d’identifier une solution adaptée et réaliste, sans tirer de conclusions hâtives sur la situation d’une personne.",
    steps: [
      ["1. Prenez contact", "Présentez votre objectif de formation ou de carrière et, dans la mesure où vous le souhaitez, la contribution que vous pourriez raisonnablement apporter."],
      ["2. Évaluation confidentielle", "Notre équipe examine vos objectifs, votre motivation, l’adéquation du programme, vos moyens financiers et les circonstances pertinentes. Des précisions complémentaires peuvent être demandées en privé si elles sont réellement nécessaires."],
      ["3. Recevez une orientation", "Nous pouvons proposer un programme ou une modalité de formation adaptée à vos objectifs et à vos moyens, sous réserve de disponibilité et de confirmation écrite."],
      ["4. Envisagez un parrainage", "Si le parcours ordinaire ou adapté reste financièrement inaccessible, vous pouvez choisir de demander votre inscription sur la liste d’attente pour un parrainage. Votre accord est indispensable."]
    ],
    pathwayTitle: "Les parcours de formation et de soutien possibles",
    pathwayOneTitle: "Un programme adapté à vos moyens", pathwayOne: "Si vous pouvez contribuer, même partiellement, aux frais de formation, nous pouvons discuter d’un programme, d’un module ou d’une modalité d’apprentissage correspondant à vos objectifs et à votre capacité actuelle. La grille tarifaire publiée demeure la référence ; tout arrangement individuel est confirmé par écrit avant l’inscription.",
    pathwayTwoTitle: "La liste d’attente pour un parrainage", pathwayTwo: "Si vous ne pouvez pas actuellement financer un programme adapté et que vous y consentez, votre demande peut être examinée en vue d’une inscription sur la liste d’attente. Celle-ci dépend de l’évaluation, de l’adéquation du programme et des soutiens disponibles. L’inscription sur la liste ne garantit ni un parrainage ni un démarrage immédiat.",
    sponsorTitle: "Deux façons volontaires de soutenir un apprenant", sponsorLead: "Les parrains et marraines restent libres de décider s’ils souhaitent soutenir quelqu’un, qui ils souhaitent soutenir et selon quelles modalités. Il n’existe aucune obligation de parrainer ; chaque arrangement doit être convenu avant le début de la formation.",
    directTitle: "1. Soutenir directement un candidat", direct: "Un parrain ou une marraine privé(e) peut choisir de soutenir un candidat particulier. L’accord du candidat, la place en formation, le montant ou la portée du soutien, le calendrier et les modalités pratiques doivent être convenus avec les personnes concernées et confirmés par écrit avant l’inscription.",
    poolTitle: "2. Contribuer par l’intermédiaire d’Alliance Anglophone", pooled: "Un parrain ou une marraine peut aussi contribuer à Alliance Anglophone afin que l’équipe identifie un candidat approprié parmi les personnes inscrites sur la liste d’attente avec leur consentement. Le choix tient compte des besoins, de la disponibilité, de l’adéquation du programme et des fonds disponibles. Le donateur peut discuter avec l’équipe des domaines de formation qu’il souhaite soutenir.",
    examplesTitle: "Quelques situations à titre d’exemple", examplesLead: "Ces exemples expliquent le fonctionnement du dispositif. Ils ne constituent pas des catégories rigides d’admissibilité et aucune situation personnelle ne garantit automatiquement un parrainage.",
    examples: [
      ["Un orphelin ou un jeune sans soutien financier", "Un jeune qui ne dispose d’aucun moyen fiable pour payer peut demander une évaluation et, si son projet est adapté, accepter d’être considéré pour un parrainage."],
      ["Une veuve qui souhaite relancer sa carrière", "Une veuve qui souhaite acquérir des compétences ou retrouver un emploi peut demander une évaluation en vue d’un parcours adapté ou d’un parrainage."],
      ["Un jeune adulte sans soutien familial", "Un jeune adulte motivé qui ne bénéficie pas d’un soutien financier familial peut être évalué afin d’identifier un parcours de formation adapté."],
      ["Un adulte ou un jeune ayant des moyens limités", "Une personne qui ne peut financer qu’une partie des frais peut être orientée vers un programme ou une modalité de formation appropriée."],
      ["Toute personne qui accepte d’attendre un soutien", "Après évaluation et avec son accord, toute personne rencontrant des difficultés financières peut demander à figurer sur la liste d’attente pour un parrainage."]
    ],
    safeguardsTitle: "Équité, dignité et confidentialité",
    safeguards: [
      "Chaque demande est examinée individuellement, avec respect et confidentialité.",
      "La situation familiale ou sociale peut être prise en compte, mais elle ne détermine pas automatiquement la décision.",
      "Aucun candidat n’est présenté à un parrain potentiel ni identifié publiquement sans son accord préalable.",
      "Les candidats ne sont pas tenus de publier ou de partager leur histoire personnelle sur les réseaux sociaux.",
      "Le parrainage dépend des possibilités adaptées et des fonds disponibles ; il n’est pas garanti.",
      "Seconde chance facilite l’accès à la formation et au développement professionnel ; ce n’est pas un programme général d’aide financière en espèces."
    ],
    closingTitle: "Votre situation ne devrait pas vous empêcher de vous renseigner sur une possibilité de formation.",
    closing: "Commencez par un échange confidentiel. Nous écouterons votre demande, examinerons votre situation et vous expliquerons les possibilités envisageables.",
    applicantMessage: "Bonjour Alliance Anglophone,\n\nJe souhaite demander une évaluation confidentielle dans le cadre du dispositif Seconde chance. Mon objectif de formation ou de carrière est [à préciser brièvement]. Je souhaite discuter de ma capacité réelle de contribution et du parcours qui pourrait me convenir. Merci de m’indiquer les prochaines étapes. Je comprends que l’évaluation ne garantit pas l’obtention d’un parrainage.",
    sponsorMessage: "Bonjour Alliance Anglophone,\n\nJe souhaite discuter d’un soutien à un apprenant dans le cadre du dispositif Seconde chance. Merci de m’expliquer les possibilités de soutien direct à un candidat ou de contribution à Alliance Anglophone pour accompagner un candidat approprié figurant sur la liste d’attente.",
    regTitle: "Les difficultés financières ne devraient pas fermer l’accès à la formation", regText: "Si les tarifs standards dépassent vos moyens actuels, demandez une évaluation confidentielle. Nous pouvons discuter d’un parcours adapté ou, avec votre accord, d’une éventuelle inscription sur la liste d’attente pour un parrainage.", regLink: "Découvrir le dispositif Seconde chance",
    partnerTitle: "Contribuez à rendre une formation accessible", partnerText: "Vous pouvez soutenir directement un candidat ou contribuer par l’intermédiaire d’Alliance Anglophone afin d’accompagner une personne appropriée inscrite sur la liste d’attente.", partnerLink: "Découvrir le parrainage des apprenants"
  },
  mg: {
    file: "mg/fahafahana-faharoa.html", registration: "mg/fisoratana.html", partners: "mg/mpiara-miombon-antoka.html",
    title: "Fahafahana faharoa | Fiofanana sy fahafahana matihanina | Alliance Anglophone",
    description: "Lalana fangatahana fanombanana amim-pitandremana ho an’ny olona sahirana ara-bola, miaraka amin’ny fiofanana mifanaraka amin’ny fahafaha-manao sy fanohanana avy amin’ny mpanohana an-tsitrapo.",
    kicker: "Fahafahana · Fandrosoana · Fanohanana",
    heading: "Fahafahana faharoa: lalana hahazoana fiofanana sy fahafahana matihanina",
    intro: "Tokony hanana fahafahana ara-drariny hampivelatra fahaiza-manao sy hanorina hoavy tsara kokoa ny tsirairay. Raha tsy zakan’ny toe-bolanao amin’izao fotoana izao ny saram-piofanana avoaka ampahibemaso, dia afaka mangataka fanombanana manokana sy tsiambaratelo ianao. Tsy ovaina ny sarany ofisialy avoaka ; ity sehatra ity kosa dia manampy antsika hitady lalana fiofanana na fanohanana mifanaraka amin’ny zava-misy.",
    applicantCta: "Hangataka fanombanana manokana", sponsorCta: "Hiresaka momba ny fanohanana mpianatra", sponsorJump: "Hijery ny fomba fanohanana",
    note: "Ny fangatahana dia tsy midika ho fisoratana voamarina na antoka hahazoana mpanohana. Hamafisina an-tsoratra mialoha ny programa, ny fandraisana anjara, ny fanohanana ary ny daty hanombohana.",
    whyTitle: "Iza no afaka mampiasa ity sehatra ity?", why: "Misokatra ho an’ny olona avy amin’ny saranga sy toe-piainana rehetra sahirana ara-bola nefa maniry hahazo fiofanana mifanaraka amin’ny tanjony ny sehatra Fahafahana faharoa. Tsy voatery ho ao anatin’ny sokajy manokana ianao vao afaka manatona sy miresaka.",
    processTitle: "Ahoana ny fizotry ny fangatahana?", processLead: "Dinihina tsirairay ny fangatahana rehetra. Ny tanjona dia ny hitady lalana mety sy azo tanterahina, fa tsy ny hitsara mialoha ny toe-javatra iainan’ny olona.",
    steps: [
      ["1. Manomboha resaka", "Lazao ny tanjonao amin’ny fiofanana na asa ary, araka izay ahazoanao aina, ny vola azonao raisina anjara."],
      ["2. Fanombanana amim-pitandremana", "Dinihin’ny ekipa ny tanjonao, ny fahavononanao, ny fifanarahan’ny programa, ny fahafahanao ara-bola ary ny toe-javatra mifandraika amin’izany. Raha tena ilaina dia mety hangataka fanazavana fanampiny aminao manokana izahay."],
      ["3. Mahazoa toro-lalana", "Mety hanoro programa na fomba fianarana mifanaraka amin’ny tanjonao sy ny fahafahanao izahay, arakaraka ny toerana misy sy ny fanamafisana an-tsoratra."],
      ["4. Diniho ny fanohanana", "Raha mbola tsy zakanao ny saram-piofanana na dia misy fandaminana mifanaraka aza, dia afaka manaiky ny hampidirana ny fangatahanao ao amin’ny lisitra fiandrasana mpanohana ianao."]
    ],
    pathwayTitle: "Lalana fiofanana sy fanohanana azo dinihina",
    pathwayOneTitle: "Programa mifanaraka amin’ny fahafahanao", pathwayOne: "Raha afaka mandray anjara amin’ny saram-piofanana ianao, na dia ampahany ihany aza, dia afaka miresaka momba ny programa, module na fandaminana fianarana mifanaraka amin’ny tanjonao sy ny fahafahanao amin’izao fotoana izao isika. Ny sarany avoaka ampahibemaso no mbola fototra ianteherana ; hamafisina an-tsoratra alohan’ny fisoratana ny fandaminana manokana rehetra.",
    pathwayTwoTitle: "Lisitra fiandrasana mpanohana", pathwayTwo: "Raha tsy afaka mandoa programa mety aminao ianao amin’izao fotoana izao ary manaiky izany, dia azo dinihina ny fampidirana ny fangatahanao ao amin’ny lisitra fiandrasana mpanohana. Miankina amin’ny fanombanana, ny fifanarahan’ny programa ary ny fanohanana misy izany. Tsy antoka hahazoana mpanohana na hanombohana avy hatrany ny fidirana ao amin’ny lisitra.",
    sponsorTitle: "Fomba roa an-tsitrapo hanohanana mpianatra", sponsorLead: "Malalaka ny safidin’ny mpanohana: izy no manapa-kevitra raha hanohana, iza no tiany hotohanana ary ahoana ny fomba hanaovany izany. Tsy misy adidy hanohana, ary tokony hifanarahana mialoha ny fandaminana rehetra.",
    directTitle: "1. Manohana kandidà iray mivantana", direct: "Afaka misafidy hanohana kandidà iray manokana ny mpanohana tsy miankina. Tokony hifanarahan’ny olona voakasika ary hohamafisina an-tsoratra alohan’ny fisoratana ny faneken’ilay kandidà, ny toerana amin’ny fiofanana, ny vola na sehatry ny fanohanana, ny fotoana ary ny fomba hanatanterahana azy.",
    poolTitle: "2. Mandray anjara amin’ny alalan’ny Alliance Anglophone", pooled: "Afaka manome fanohanana ho an’ny Alliance Anglophone koa ny mpanohana, mba hahafahan’ny ekipa misafidy kandidà mety avy amin’ny lisitra fiandrasana izay nanaiky hampidirina ao. Dinihina ny filàn’ilay olona, ny fahavononany, ny fifanarahan’ny programa ary ny vola misy. Afaka miresaka amin’ny ekipa momba ny sehatra tiany hotohanana ny mpanohana.",
    examplesTitle: "Ohatra hanazavana ny fomba fiasany", examplesLead: "Ohatra fanazavana ihany ireo fa tsy sokajy raikitra mamaritra izay mahazo fanohanana. Tsy misy toe-javatra iray miantoka ho azy ny fahazoana mpanohana.",
    examples: [
      ["Kamboty na tanora tsy manana fanohanana ara-bola", "Afaka mangataka fanombanana ny tanora tsy manana vola azo antoka handoavana fiofanana ary, raha mifanaraka amin’ny tanjony, manaiky hodinihina amin’ny fanohanana."],
      ["Mpitondratena mitady fahafahana vaovao amin’ny asa", "Afaka mangataka fanombanana ny mpitondratena te hampivelatra fahaiza-manao na hiverina amin’ny asa, mba hijerena lalana mifanaraka na fanohanana."],
      ["Tanora lehibe tsy manana fanohanana avy amin’ny fianakaviana", "Azo dinihina ny lalana fiofanana mety ho an’ny tanora lehibe mazoto nefa tsy mahazo fanohanana ara-bola avy amin’ny fianakaviana."],
      ["Olon-dehibe na tanora voafetra ny fahafahany ara-bola", "Afaka tarihina amin’ny programa na fandaminana fianarana mifanaraka amin’ny vola zakany ny olona tsy afaka mandoa afa-tsy ampahany amin’ny sarany."],
      ["Izay rehetra manaiky hiandry fanohanana", "Rehefa vita ny fanombanana ary manaiky ilay olona, dia afaka mangataka hiditra ao amin’ny lisitra fiandrasana mpanohana izay sahirana ara-bola."]
    ],
    safeguardsTitle: "Rariny, hasina ary tsiambaratelo",
    safeguards: [
      "Dinihina tsirairay, amim-panajana ary amim-pitandremana ny fangatahana rehetra.",
      "Mety ho dinihina ny toe-pianakaviana na toe-piarahamonina, saingy tsy izany irery no mamaritra ny fanapahan-kevitra.",
      "Tsy aseho amin’ny mpanohana mety hanampy na avoaka ampahibemaso ny mombamomba ny kandidà raha tsy efa nanaiky izy.",
      "Tsy voatery hamoaka na hizara ny tantaram-piainany amin’ny tambajotra sosialy ny mpangataka.",
      "Miankina amin’ny fahafahana sy ny vola misy ny fanohanana ; tsy azo antoka mialoha izany.",
      "Lalana hahazoana fiofanana sy fampandrosoana matihanina ny Fahafahana faharoa, fa tsy programa fanomezana vola ankapobeny."
    ],
    closingTitle: "Tsy tokony hanakana anao tsy hanontany momba ny fiofanana ny toe-javatra iainanao.",
    closing: "Atombohy amin’ny resaka manokana sy tsiambaratelo. Hihaino anao izahay, handinika ny toe-javatra ary hanazava ny safidy mety hisy.",
    applicantMessage: "Salama Alliance Anglophone,\n\nTe hangataka fanombanana manokana ao amin’ny sehatra Fahafahana faharoa aho. Izao ny tanjoko amin’ny fiofanana na asa: [farito fohy]. Te hiresaka momba ny vola tena zakako raisina anjara sy ny lalana mety amiko aho. Mba lazao amiko ny dingana manaraka. Fantatro fa tsy miantoka fahazoana mpanohana ny fanombanana.",
    sponsorMessage: "Salama Alliance Anglophone,\n\nTe hiresaka momba ny fanohanana mpianatra amin’ny alalan’ny sehatra Fahafahana faharoa aho. Mba hazavao ny fomba ahafahana manohana kandidà iray mivantana na mandray anjara amin’ny Alliance Anglophone mba hanohanana kandidà mety ao amin’ny lisitra fiandrasana.",
    regTitle: "Tsy tokony hanakana ny fianarana ny fahasahiranana ara-bola", regText: "Raha tsy zakanao amin’izao fotoana izao ny sarany mahazatra, mangataha fanombanana manokana sy tsiambaratelo. Afaka miresaka momba ny lalana fiofanana mifanaraka aminao isika na, raha manaiky ianao, mijery ny mety hampidirana anao ao amin’ny lisitra fiandrasana mpanohana.", regLink: "Hijery ny sehatra Fahafahana faharoa",
    partnerTitle: "Ampio hanokatra fahafahana hianatra", partnerText: "Afaka manohana kandidà iray mivantana ianao na mandray anjara amin’ny alalan’ny Alliance Anglophone mba hanohanana olona mety ao amin’ny lisitra fiandrasana.", partnerLink: "Hijery ny fanohanana mpianatra"
  }
};

function page(language, c) {
  const applicantUrl = whatsapp(c.applicantMessage);
  const sponsorUrl = whatsapp(c.sponsorMessage);
  const steps = c.steps.map(([title, body]) => `<article class="pathway-step"><span>${title.split(".")[0]}</span><h3>${title.replace(/^\d+\.\s*/, "")}</h3><p>${body}</p></article>`).join("\n");
  const examples = c.examples.map(([title, body]) => `<article class="card scenario-card"><h3>${title}</h3><p>${body}</p></article>`).join("\n");
  const safeguards = c.safeguards.map((item) => `<li>${item}</li>`).join("\n");
  const langNames = { en: ["French", "Malagasy"], fr: ["Anglais", "Malgache"], mg: ["Frantsay", "Anglisy"] }[language];
  const flags = `<div class="language-switcher" aria-label="${language === "en" ? "Choose another language" : language === "fr" ? "Choisir une autre langue" : "Misafidiana fiteny hafa"}"><a href="../fr/seconde-chance.html" lang="fr" hreflang="fr" aria-label="${langNames[0]}"><img src="../assets/flag-fr-v2.svg" alt="" class="flag-icon" width="24" height="16"></a><a href="../en/second-chance.html" lang="en" hreflang="en" aria-label="English"><img src="../assets/flag-us-v2.svg" alt="" class="flag-icon" width="24" height="16"></a><a href="../mg/fahafahana-faharoa.html" lang="mg" hreflang="mg" aria-label="${langNames[1]}"><img src="../assets/flag-mg-v2.svg" alt="" class="flag-icon" width="24" height="16"></a></div>`;
  return `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${c.title}</title>
  <meta name="description" content="${c.description}">
  <link rel="canonical" href="https://allianceanglophone.mg/${c.file}">
  <link rel="stylesheet" href="../assets/style-v2.css">
  <link rel="stylesheet" href="../assets/secondary-pages-v2.css">
  <link rel="stylesheet" href="../assets/second-chance-v1.css">
</head>
<body class="second-chance-page">
  <header class="topbar">
    <a class="brand" href="index.html"><img src="../assets/logo-v2.webp" alt="Alliance Anglophone" width="56" height="56"><span>Alliance Anglophone</span></a>
    <nav aria-label="Primary navigation">${flags}</nav>
  </header>
  <main id="main-content">
    <section class="page-hero second-chance-hero"><p class="hero-kicker">${c.kicker}</p><h1>${c.heading}</h1><p>${c.intro}</p><div class="btn-row second-chance-actions"><a class="btn btn-primary" data-event="second_chance_applicant" href="${applicantUrl}">${c.applicantCta}</a><a class="btn btn-secondary" href="#sponsorship">${c.sponsorJump}</a></div><p class="second-chance-note">${c.note}</p></section>
    <section class="section-white"><div class="statement"><h2>${c.whyTitle}</h2><p>${c.why}</p></div></section>
    <section><div class="section-title"><h2>${c.processTitle}</h2><p>${c.processLead}</p></div><div class="pathway-grid second-chance-steps">${steps}</div></section>
    <section class="section-white" id="learning-pathways"><div class="section-title"><h2>${c.pathwayTitle}</h2></div><div class="two-col"><article class="card"><h3>${c.pathwayOneTitle}</h3><p>${c.pathwayOne}</p></article><article class="card"><h3>${c.pathwayTwoTitle}</h3><p>${c.pathwayTwo}</p></article></div></section>
    <section class="highlight" id="sponsorship"><div class="section-title"><h2>${c.sponsorTitle}</h2><p>${c.sponsorLead}</p></div><div class="two-col"><article class="impact-box"><h3>${c.directTitle}</h3><p>${c.direct}</p></article><article class="impact-box"><h3>${c.poolTitle}</h3><p>${c.pooled}</p></article></div><div class="btn-row second-chance-sponsor-action"><a class="btn btn-primary" data-event="second_chance_sponsor" href="${sponsorUrl}">${c.sponsorCta}</a></div></section>
    <section><div class="section-title"><h2>${c.examplesTitle}</h2><p>${c.examplesLead}</p></div><div class="scenario-grid">${examples}</div></section>
    <section class="section-white"><div class="statement safeguards-box"><h2>${c.safeguardsTitle}</h2><ul>${safeguards}</ul></div></section>
    <section class="cta"><h2>${c.closingTitle}</h2><p>${c.closing}</p><div class="btn-row second-chance-actions"><a class="btn btn-primary" data-event="second_chance_applicant" href="${applicantUrl}">${c.applicantCta}</a><a class="btn btn-secondary" data-event="second_chance_sponsor" href="${sponsorUrl}">${c.sponsorCta}</a></div></section>
  </main>
  <footer><p>© 2026 Alliance Anglophone.</p></footer>
  <script src="../assets/site-v2.js"></script>
</body>
</html>
`;
}

for (const [language, c] of Object.entries(copy)) {
  writeFileSync(join(root, c.file), page(language, c));

  const registrationPath = join(root, c.registration);
  let registration = readFileSync(registrationPath, "utf8");
  if (!registration.includes("data-second-chance-entry")) {
    const section = `<section class="section-white second-chance-entry" data-second-chance-entry><div class="section-title"><h2>${c.regTitle}</h2><p>${c.regText}</p><a class="btn btn-primary" href="${c.file.split("/")[1]}">${c.regLink}</a></div></section>`;
    registration = registration.replace("</main>", `${section}\n</main>`);
    writeFileSync(registrationPath, registration);
  }

  const partnersPath = join(root, c.partners);
  let partners = readFileSync(partnersPath, "utf8");
  if (!partners.includes("data-second-chance-sponsor")) {
    const section = `<section class="section-white second-chance-entry" data-second-chance-sponsor><div class="section-title"><h2>${c.partnerTitle}</h2><p>${c.partnerText}</p><a class="btn btn-primary" href="${c.file.split("/")[1]}#sponsorship">${c.partnerLink}</a></div></section>`;
    partners = partners.replace("</main>", `${section}\n</main>`);
    writeFileSync(partnersPath, partners);
  }
}

console.log("Generated the multilingual Second Chance pages and registration/sponsor entry points.");
