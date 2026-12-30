import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;

const locales = {
  fr: {
    files: { home: "fr/index.html", programs: "fr/programmes.html", pricing: "fr/tarifs.html", registration: "fr/inscription.html" },
    links: { programs: "programmes.html", pricing: "tarifs.html", registration: "inscription.html", contact: "contact.html", privacy: "confidentialite.html", privacyLabel: "politique de confidentialité", terms: "conditions.html", termsLabel: "conditions de paiement" },
    home: {
      kicker: "Inscriptions ouvertes toute l’année", title: "N’attendez plus—commencez dès aujourd’hui à progresser en anglais.", lead: "Formation en ligne et en présentiel à Toamasina, axée sur l’expression orale, la confiance et les compétences utiles aux études ou au travail.", primary: "Demander une place dans la prochaine cohorte", register: "Choisir ce programme", contact: "Nous contacter sur WhatsApp", meta: "Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Des cours en ligne et en présentiel sont proposés à Toamasina. La place et les horaires sont confirmés par écrit.",
      primaryMessage: "Bonjour Alliance Anglophone,\n\nJe souhaite demander une place dans la prochaine cohorte d’anglais général, prévue début février 2027 ou au début d’un mois suivant. Merci de me confirmer le programme, la date, les horaires et les conditions d’inscription.",
      aboutTitle: "Plus qu’une école d’anglais", about: "Nos parcours relient la pratique de l’anglais aux besoins réels des études, de l’emploi, de l’entrepreneuriat et de la communication professionnelle.",
      pillars: [["Anglais pratique", "Conversation, compréhension, vocabulaire et expression pour des situations réelles."], ["Compétences professionnelles", "CV, entretiens, travail en équipe, confiance et communication adaptée au travail."], ["Repères internationaux", "Progression informée par le CECRL, avec des objectifs communicatifs observables. Il ne s’agit pas d’une certification officielle du CECRL."]],
      exploreTitle: "Choisissez votre parcours", explore: "Consultez la liste complète des programmes et leurs durées avant de transmettre votre demande.", viewPrograms: "Voir les programmes", viewPricing: "Voir les tarifs", trust: "Avant tout paiement, vous recevez une confirmation écrite du programme, des dates, du montant et des conditions applicables.", cta: "Prêt à progresser en anglais ?"
    },
    programsHeading: ["Des programmes pour chaque objectif", "L’anglais général suit une progression informée par le CECRL et centrée sur la communication en situation réelle. Les détails de groupe et d’horaire sont confirmés par écrit avant l’inscription."],
    programs: [
      ["Fondamentaux", "Anglais général", "Du niveau débutant au niveau avancé : compréhension, expression orale, lecture, écriture, grammaire et vocabulaire."],
      ["Intensif", "Anglais intensif – 1 mois", "Un programme accéléré axé sur la compréhension, la prononciation, le vocabulaire pratique et la fluidité."],
      ["Entrepreneuriat", "Anglais des affaires et entrepreneuriat", "Communication pour réunions, emails, présentations, service client, négociation et projets d’entreprise."],
      ["Tourisme", "Anglais pour le tourisme", "Accueil, guidage, réservations, itinéraires, patrimoine et communication avec les voyageurs."],
      ["Hôtellerie", "Anglais pour l’hôtellerie et la restauration", "Réception, réservations, restauration, réclamations et relation client."],
      ["BPO", "Anglais Call Center / BPO", "Communication téléphonique, écoute, scripts, support client et gestion professionnelle des échanges."],
      ["Technique", "Anglais technique et maritime", "Vocabulaire et communication pour la logistique, les opérations portuaires, la maintenance et la sécurité."],
      ["Développement", "Anglais ONG et développement", "Communication de projet, terrain, rapports, coordination et partenaires internationaux."],
      ["Employabilité", "Développement de carrière, CV et entretiens", "Orientation, objectifs, CV, lettre de motivation, recherche d’emploi, LinkedIn et simulations d’entretien."],
      ["Leadership", "Développement personnel et compétences de vie", "Confiance, leadership, communication assertive, gestion du temps, résilience, collaboration et prise de décision."],
      ["Pédagogie", "Formation des enseignants et anglais de la classe", "Planification, consignes, activités, gestion de classe, évaluation et enseignement à distance."],
      ["Santé", "Anglais médical et communication en santé", "Terminologie et communication professionnelle pour les soins, l’hôpital et les équipes internationales. Ce programme ne remplace pas une formation clinique."],
      ["Jeunes", "Anglais pour enfants et adolescents", "Parcours progressif pour développer compréhension, expression et confiance chez les jeunes apprenants."],
      ["Médias", "Journalisme pratique en anglais avec renforcement en français", "Formation professionnalisante de six mois minimum avec théorie, pratique encadrée et activités de terrain."],
      ["Pratique orale", "English Speaking Club", "Activité distincte de conversation guidée pour renforcer la fluidité, l’écoute et la confiance, avec sa propre inscription et son propre tarif."],
      ["Organisations", "Formation entreprise et institutionnelle", "Programme personnalisé pour les équipes, entreprises, associations et institutions."]
    ],
    pricingHeading: ["Tarifs et durées transparents", "Le tarif standard individuel de l’anglais général est de 90 000 Ar par mois. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Des cours en ligne et en présentiel sont proposés à Toamasina. La place et les horaires sont confirmés par écrit."],
    priceLabels: { month: "/ mois", program: "/ programme", full: "/ parcours complet", session: "/ séance", free: "Orientation gratuite", register: "Choisir ce programme", ask: "Demander les modalités" },
    prices: [
      ["Base", "Anglais général – Débutant", "90 000 Ar / mois", "Parcours de 12 semaines informé par le CECRL, avec des leçons et exercices en semaine et une visioconférence pédagogique chaque samedi. L’heure est convenue entre le formateur et la cohorte. L’English Speaking Club fait l’objet d’une inscription distincte."],
      ["Général", "Anglais général – Intermédiaire", "90 000 Ar / mois", "Durée : trois mois, avec une visioconférence pédagogique chaque samedi à une heure convenue entre le formateur et la cohorte. L’English Speaking Club est une activité distincte."],
      ["Général", "Anglais général – Avancé", "90 000 Ar / mois", "Durée : trois mois, avec une visioconférence pédagogique chaque samedi à une heure convenue entre le formateur et la cohorte. L’English Speaking Club est une activité distincte."],
      ["Intensif", "Anglais intensif – 1 mois", "90 000 Ar / programme", "L’English Speaking Club est une activité distincte avec sa propre inscription."],
      ["Carrière", "Développement de carrière – parcours complet", "180 000 Ar", "12 semaines. 165 000 Ar en paiement intégral anticipé. Modules ciblés : 25 000 Ar pour une séance, 45 000 Ar pour deux, 60 000 Ar pour trois."],
      ["Leadership", "Développement personnel et compétences de vie", "Tarif à confirmer", "Parcours complet de 12 semaines ou modules ciblés. Demandez les modalités écrites avant paiement."],
      ["Spécialisé", "Anglais technique et/ou des affaires", "125 000 Ar / mois", "Tarif individuel pour les parcours Business English, BPO, technique, maritime et communication professionnelle spécialisée."],
      ["Journalisme", "Journalisme pratique en anglais", "90 000 Ar / mois", "Durée minimale : six mois, avec théorie, pratique encadrée et activités de terrain."],
      ["Tourisme", "Anglais pour le tourisme", "90 000 Ar / mois", "Renforcement en français inclus."],
      ["Hôtellerie", "Anglais pour l’hôtellerie et la restauration", "90 000 Ar / mois", "Renforcement en français inclus."],
      ["Jeunes", "Anglais pour enfants et adolescents", "35 000 Ar / mois", "Cours en ligne organisés selon le niveau et les disponibilités du groupe."],
      ["Organisations", "Formation entreprise et institutionnelle", "150 000 Ar / séance", "Séance en ligne de 90 minutes, jusqu’à 15 participants. Forfait de huit séances : 1 100 000 Ar. Sur mesure : devis."],
      ["Club", "English Speaking Club", "20 000 Ar / mois", "Activité distincte avec sa propre inscription et son propre tarif, y compris pour les apprenants inscrits à un autre programme."],
      ["Orientation", "Besoin d’aide pour choisir ?", "Gratuit", "Contactez-nous avant l’inscription."]
    ],
    registration: {
      heading: "Commencez votre parcours vers la réussite en anglais", intro: "Les demandes d’inscription sont ouvertes toute l’année. Les cours sont proposés en ligne et en présentiel à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Nous confirmons le groupe, les horaires et les conditions par écrit.", formTitle: "Choisissez votre parcours", beginnerTitle: "Anglais général", beginnerDetails: "Débutant à avancé • progression informée par le CECRL • visioconférence chaque samedi à une heure convenue entre le formateur et la cohorte • inscription distincte au Speaking Club", beginnerCta: "Demander une place", specialistTitle: "Anglais technique et des affaires", specialistDetails: "Parcours individuel spécialisé • contenu adapté à votre secteur", specialistCta: "Choisir ce parcours", pricingCta: "Voir les tarifs applicables", detailedSummary: "Voir le formulaire complet d’inscription", detailedTitle: "Demande détaillée", notice: "Le site ne stocke pas ce formulaire. Il prépare un message WhatsApp que vous choisissez ensuite d’envoyer.", submit: "Préparer la demande sur WhatsApp", help: "Besoin d’aide avant l’inscription ?", process: "Après réception, nous confirmons votre orientation, le groupe, le montant et les conditions par écrit.", consent: "J’ai lu la politique de confidentialité et j’accepte de préparer ce message WhatsApp.", terms: "Je comprends qu’une place et un paiement ne sont confirmés qu’après réception des conditions écrites.", labels: ["Nom complet", "Âge", "Numéro WhatsApp", "Adresse email", "Ville / Localisation", "Niveau actuel en anglais", "Programme souhaité", "Module de développement de carrière", "Module de développement personnel", "Cohorte ou mois de début souhaité", "Durée souhaitée", "Format souhaité", "Objectif principal", "Message complémentaire"],
      levels: ["Débutant", "Élémentaire", "Intermédiaire", "Intermédiaire avancé", "Avancé", "Je ne suis pas sûr(e)"],
      cohorts: ["Prochaine cohorte – début février 2027, puis début de chaque mois", "Cohorte d’un mois ultérieur – début du mois", "Date flexible / j’ai besoin d’une orientation"],
      durations: ["Selon le programme / à confirmer", "1 séance ciblée", "2 séances ciblées", "3 séances ciblées", "12 semaines – parcours complet", "1 mois", "3 mois", "6 mois", "J’ai besoin d’une orientation"],
      formats: ["Cours collectif en ligne (6 à 15 participants)", "Micro-cohorte spécialisée en ligne", "English Speaking Club uniquement", "Formation entreprise ou institution en ligne", "Cours en présentiel à Toamasina", "Je ne suis pas encore sûr(e)"],
      goals: ["Emploi", "Évolution de carrière", "Études à l’étranger", "Voyage", "Business", "Développement personnel", "Autre"],
      select: "Sélectionnez", messagePlaceholder: "Précisez votre objectif, vos disponibilités ou vos questions."
    }
  },
  en: {
    files: { home: "en/index.html", programs: "en/programs.html", pricing: "en/pricing.html", registration: "en/registration.html" },
    links: { programs: "programs.html", pricing: "pricing.html", registration: "registration.html", contact: "contact.html", privacy: "privacy.html", privacyLabel: "privacy policy", terms: "terms.html", termsLabel: "payment terms" },
    home: { kicker: "Registration open year-round", title: "Don’t wait—start improving your English today.", lead: "Online learning and in-person classes in Toamasina, building practical English and professional skills for study, work, and career growth.", primary: "Request a place in the next cohort", register: "Choose this program", contact: "Contact us on WhatsApp", meta: "New cohorts start in early February 2027, then at the beginning of each month. Online learning and in-person classes are available in Toamasina. Your place and timetable are confirmed in writing.", primaryMessage: "Hello Alliance Anglophone,\n\nI would like to request a place in the next General English cohort, starting in early February 2027 or at the beginning of a later month. Please confirm the program, date, timetable, and enrollment terms.", aboutTitle: "More than an English school", about: "Our pathways connect English practice with real needs in education, employment, entrepreneurship, and professional communication.", pillars: [["Practical English", "Conversation, comprehension, vocabulary, and expression for real situations."], ["Professional skills", "CVs, interviews, teamwork, confidence, and workplace communication."], ["Internationally informed", "CEFR-informed progression with observable communicative goals. This is not an official CEFR qualification."]], exploreTitle: "Choose your pathway", explore: "Review the complete list of programs and durations before submitting your request.", viewPrograms: "View programs", viewPricing: "View pricing", trust: "Before paying, you receive written confirmation of the program, dates, amount, and applicable terms.", cta: "Ready to improve your English?" },
    programsHeading: ["Programs for every goal", "General English uses CEFR-informed progression focused on communication in real situations. Group and schedule details are confirmed in writing before registration."],
    programs: [
      ["Foundation", "General English", "Beginner to advanced: listening, speaking, reading, writing, grammar, and vocabulary. Guided weekday learning and a Saturday videoconference, with the time agreed between the trainer and cohort."], ["Intensive", "Intensive English – 1 month", "An accelerated program focused on comprehension, pronunciation, practical vocabulary, and fluency."], ["Enterprise", "Business English and Entrepreneurship", "Communication for meetings, emails, presentations, customer service, negotiation, and enterprise projects."], ["Tourism", "English for Tourism", "Welcoming visitors, guiding, reservations, itineraries, heritage, and traveller communication."], ["Hospitality", "English for Hospitality and Catering", "Reception, bookings, food service, complaints, and customer relations."], ["BPO", "Call Center / BPO English", "Telephone communication, listening, scripts, customer support, and professional call handling."], ["Technical", "Technical and Maritime English", "Vocabulary and communication for logistics, port operations, maintenance, and safety."], ["Development", "NGO and Development English", "Project, field, reporting, coordination, and international-partner communication."], ["Employability", "Career Development, CVs, and Interviews", "Guidance, goals, CVs, cover letters, job search, LinkedIn, and interview simulations."], ["Leadership", "Personal Development and Life Skills", "Confidence, leadership, assertive communication, time management, resilience, collaboration, and decision-making."], ["Teaching", "Teacher Training and Classroom English", "Planning, classroom instructions, activities, management, assessment, and remote teaching."], ["Health", "Medical English and Healthcare Communication", "Professional terminology and communication for healthcare, hospitals, and international teams. It does not replace clinical training."], ["Young learners", "English for Children and Teens", "A progressive pathway that develops comprehension, expression, and confidence."], ["Media", "Practical Journalism in English with French Support", "A career-oriented program of at least six months with theory, guided practice, and field activities."], ["Speaking", "English Speaking Club", "Separate guided-conversation activity to build fluency, listening, and confidence, with its own registration and fee."], ["Organisations", "Corporate and Institutional Training", "A tailored program for teams, companies, associations, and institutions."]
    ],
    pricingHeading: ["Transparent prices and durations", "Standard individual General English tuition is 90,000 Ar per month. Online learning and in-person classes are available in Toamasina. New cohorts start in early February 2027, then at the beginning of each month; places and timetables are confirmed in writing."],
    prices: [
      ["Foundation", "General English – Beginner", "90,000 Ar / month", "A 12-week CEFR-informed pathway with guided lessons and practice during the week and a weekly Saturday videoconference. The time is agreed between the trainer and cohort. The English Speaking Club requires separate registration."], ["General", "General English – Intermediate", "90,000 Ar / month", "Three months, with a weekly Saturday videoconference at a time agreed between the trainer and cohort. English Speaking Club is a separate activity."], ["General", "General English – Advanced", "90,000 Ar / month", "Three months, with a weekly Saturday videoconference at a time agreed between the trainer and cohort. English Speaking Club is a separate activity."], ["Intensive", "Intensive English – 1 month", "90,000 Ar / program", "English Speaking Club is a separate activity with separate registration."], ["Career", "Career Development – complete pathway", "180,000 Ar", "12 weeks. 165,000 Ar with full early payment. Targeted modules: 25,000 Ar for one session, 45,000 Ar for two, or 60,000 Ar for three."], ["Leadership", "Personal Development and Life Skills", "Price to be confirmed", "Complete 12-week pathway or targeted modules. Request written terms before paying."], ["Specialist", "Technical and/or Business English", "125,000 Ar / month", "Individual tuition for Business English, BPO, technical, maritime, and specialist professional communication pathways."], ["Journalism", "Practical Journalism in English", "90,000 Ar / month", "Minimum six months, combining theory, guided practice, and field activities."], ["Tourism", "English for Tourism", "90,000 Ar / month", "French support included."], ["Hospitality", "English for Hospitality and Catering", "90,000 Ar / month", "French support included."], ["Young learners", "English for Children and Teens", "35,000 Ar / month", "Online classes organised according to learner level and group availability."], ["Organisations", "Corporate and Institutional Training", "150,000 Ar / session", "90-minute online session for up to 15 participants. Eight-session package: 1,100,000 Ar. Tailored work: quotation."], ["Club", "English Speaking Club", "20,000 Ar / month", "A separate activity with its own registration and fee, including for learners enrolled in another program."], ["Guidance", "Need help choosing?", "Free", "Contact us before registering."]
    ],
    registration: { heading: "Start your journey toward English success", intro: "Registration requests are open year-round. Online learning and in-person classes are available in Toamasina. New cohorts start in early February 2027, then at the beginning of each month; we confirm the group, timetable, and terms in writing.", formTitle: "Choose your pathway", beginnerTitle: "General English", beginnerDetails: "Beginner to advanced • CEFR-informed progression • weekly Saturday videoconference, time agreed with the trainer and cohort • English Speaking Club registered separately", beginnerCta: "Request a place", specialistTitle: "Technical and Business English", specialistDetails: "Specialist individual pathway • content adapted to your sector", specialistCta: "Choose this pathway", pricingCta: "View applicable fees", detailedSummary: "View the complete registration form", detailedTitle: "Detailed request", notice: "The website does not store this form. It prepares a WhatsApp message that you then choose whether to send.", submit: "Prepare request on WhatsApp", help: "Need help before registering?", process: "After receiving your message, we confirm guidance, group, amount, and terms in writing.", consent: "I have read the privacy policy and agree to prepare this WhatsApp message.", terms: "I understand that a place and payment are confirmed only after I receive the written terms.", labels: ["Full name", "Age", "WhatsApp number", "Email address", "City / Location", "Current English level", "Program of interest", "Career development module", "Personal development module", "Preferred cohort or starting month", "Preferred duration", "Preferred format", "Main goal", "Additional message"], levels: ["Beginner", "Elementary", "Intermediate", "Upper-intermediate", "Advanced", "I am not sure"], cohorts: ["Next cohort – early February 2027, then at the beginning of each month", "A later monthly cohort – beginning of the month", "Flexible start / I need guidance"], durations: ["According to program / to be confirmed", "1 targeted session", "2 targeted sessions", "3 targeted sessions", "12 weeks – complete pathway", "1 month", "3 months", "6 months", "I need guidance"], formats: ["Online group class (6 to 15 participants)", "Online specialist micro-cohort", "English Speaking Club only", "Online corporate or institutional training", "In-person class in Toamasina", "I am not sure yet"], goals: ["Employment", "Career progression", "Study abroad", "Travel", "Business", "Personal development", "Other"], select: "Select", messagePlaceholder: "Tell us about your goal, availability, or questions." }
  },
  mg: {
    files: { home: "mg/index.html", programs: "mg/programa.html", pricing: "mg/saram-piofanana.html", registration: "mg/fisoratana.html" },
    links: { programs: "programa.html", pricing: "saram-piofanana.html", registration: "fisoratana.html", contact: "fifandraisana.html", privacy: "tsiambaratelo.html", privacyLabel: "politika momba ny tsiambaratelo", terms: "fepetra.html", termsLabel: "fepetra momba ny fandoavana" },
    home: { kicker: "Misokatra mandritra ny taona ny fisoratana anarana", title: "Aza miandry ela—atombohy anio ny fandrosoanao amin’ny teny anglisy.", lead: "Fampianarana en ligne sy mivantana eto Toamasina, hampivelarana ny anglisy azo ampiasaina sy ny fahaiza-manao matihanina ho an’ny fianarana, asa ary fandrosoana.", primary: "Mangataha toerana amin’ny cohorte manaraka", register: "Hisafidy ity programa ity", contact: "Hifandray amin’ny WhatsApp", meta: "Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misy fampianarana en ligne sy mivantana eto Toamasina. Hamafisina an-tsoratra ny toerana sy ny ora.", primaryMessage: "Salama Alliance Anglophone,\n\nTe hangataka toerana amin’ny cohorte Anglisy ankapobeny manaraka aho, manomboka amin’ny fiandohan’ny Febroary 2027 na amin’ny fiandohan’ny volana manaraka. Mba hamafiso ny programa, ny daty, ny ora ary ny fepetra fisoratana.", aboutTitle: "Tsy sekoly anglisy tsotra fotsiny", about: "Ny lalam-piofananay dia mampifandray ny fampiharana anglisy amin’ny filàna tena izy amin’ny fianarana, asa, fandraharahana ary fifandraisana matihanina.", pillars: [["Anglisy azo ampiasaina", "Resaka, fahazoana, voambolana ary fanehoan-kevitra amin’ny toe-javatra tena izy."], ["Fahaiza-manao matihanina", "CV, entretien, fiaraha-miasa, fahatokisan-tena ary fifandraisana amin’ny asa."], ["Tari-dalana iraisam-pirenena", "Fandrosoana mampiasa ny CEFR ho tari-dalana, miaraka amin’ny tanjona mazava sy azo refesina amin’ny fifandraisana. Tsy mari-pahaizana CEFR ofisialy izy ity."]], exploreTitle: "Safidio ny lalanao", explore: "Jereo ny programa rehetra sy ny faharetany alohan’ny handefasana ny fangatahanao.", viewPrograms: "Jereo ny programa", viewPricing: "Jereo ny saram-piofanana", trust: "Alohan’ny handoavana dia mahazo fanamafisana an-tsoratra momba ny programa, daty, vola ary fepetra ampiharina ianao.", cta: "Vonona hanatsara ny anglisy ve ianao?" },
    programsHeading: ["Programa mifanaraka amin’ny tanjona rehetra", "Ny Anglisy ankapobeny dia mampiasa ny CEFR ho tari-dalana ary mifantoka amin’ny fifandraisana amin’ny toe-javatra tena izy. Hamafisina an-tsoratra ny groupe sy ora alohan’ny fisoratana."],
    programs: [
      ["Fototra", "Anglisy ankapobeny", "Manomboka amin’ny débutant ka hatramin’ny avancé: fihainoana, fitenenana, famakiana, fanoratana, grammaire ary voambolana. Lesona sy fanazaran-tena mandritra ny herinandro ary visioconférence isaky ny Sabotsy amin’ny ora ifanarahan’ny mpampiofana sy ny cohorte."], ["Intensif", "Anglisy intensive – 1 volana", "Programa haingana mifantoka amin’ny fahazoana, prononciation, voambolana azo ampiasaina ary fluidité."], ["Fandraharahana", "Anglisy ho an’ny raharaham-barotra sy fandraharahana", "Fifandraisana amin’ny réunion, email, présentation, service client, négociation ary tetikasa."], ["Fizahantany", "Anglisy ho an’ny fizahantany", "Fandraisana vahiny, guidage, réservation, itinéraire, vakoka ary fifandraisana amin’ny mpandeha."], ["Hôtellerie", "Anglisy ho an’ny hôtellerie sy restauration", "Réception, réservation, sakafo, fitarainana ary fifandraisana amin’ny mpanjifa."], ["BPO", "Anglisy Call Center / BPO", "Fifandraisana an-telefaonina, fihainoana, script, fanohanana mpanjifa ary fitantanana antso."], ["Teknika", "Anglisy teknika sy maritime", "Voambolana sy fifandraisana amin’ny logistique, port, maintenance ary sécurité."], ["Développement", "Anglisy ho an’ny ONG sy développement", "Fifandraisana momba ny tetikasa, terrain, rapport, coordination ary mpiara-miombon’antoka iraisam-pirenena."], ["Asa", "Fampandrosoana ny asa, CV ary entretien", "Orientation, tanjona, CV, lettre de motivation, fitadiavana asa, LinkedIn ary simulation entretien."], ["Leadership", "Fampandrosoana manokana sy fahaiza-miaina", "Fahatokisan-tena, leadership, communication assertive, fitantanana fotoana, résilience, fiaraha-miasa ary fanapahan-kevitra."], ["Fampianarana", "Fampiofanana mpampianatra sy anglisy ao an-dakilasy", "Planification, consigne, activité, fitantanana kilasy, évaluation ary fampianarana lavitra."], ["Fahasalamana", "Anglisy ara-pitsaboana sy fifandraisana amin’ny fahasalamana", "Terminologie sy fifandraisana matihanina ho an’ny fitsaboana, hopitaly ary ekipa iraisam-pirenena. Tsy manolo fiofanana clinique izy ity."], ["Tanora", "Anglisy ho an’ny ankizy sy tanora", "Lalana miandalana hampivelarana ny fahazoana, fanehoan-kevitra ary fahatokisan-tena."], ["Media", "Asa fanaovan-gazety amin’ny anglisy miaraka amin’ny fanamafisana frantsay", "Programa matihanina enim-bolana farafahakeliny ahitana teoria, fampiharana tari-dalana ary asa eny an-kianja."], ["Fitenenana", "English Speaking Club", "Hetsika resaka tari-dalana misaraka, misy fisoratana anarana sy sarany manokana, hanatsarana ny fitenenana, fihainoana ary fahatokisan-tena."], ["Fikambanana", "Fiofanana ho an’ny orinasa sy andrim-panjakana", "Programa amboarina manokana ho an’ny ekipa, orinasa, fikambanana ary andrim-panjakana."]
    ],
    pricingHeading: ["Saram-piofanana sy faharetana mazava", "90 000 Ar isam-bolana ny saram-piofanana mahazatra ho an’olon-tokana amin’ny Anglisy ankapobeny. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misy fampianarana en ligne sy mivantana eto Toamasina. Hamafisina an-tsoratra ny toerana sy ny ora."],
    prices: [
      ["Fototra", "Anglisy ankapobeny – Débutant", "90 000 Ar / volana", "Lalana 12 herinandro mampiasa ny CEFR ho tari-dalana, miaraka amin’ny lesona sy fanazaran-tena mandritra ny herinandro ary visioconférence pédagogique isaky ny Sabotsy. Ny ora dia ifanarahan’ny mpampiofana sy ny cohorte. Misaraka ny fisoratana anarana amin’ny English Speaking Club."], ["Ankapobeny", "Anglisy ankapobeny – Intermédiaire", "90 000 Ar / volana", "Telo volana, miaraka amin’ny visioconférence pédagogique isaky ny Sabotsy amin’ny ora ifanarahan’ny mpampiofana sy ny cohorte. Hetsika misaraka ny English Speaking Club."], ["Ankapobeny", "Anglisy ankapobeny – Avancé", "90 000 Ar / volana", "Telo volana, miaraka amin’ny visioconférence pédagogique isaky ny Sabotsy amin’ny ora ifanarahan’ny mpampiofana sy ny cohorte. Hetsika misaraka ny English Speaking Club."], ["Intensif", "Anglisy intensive – 1 volana", "90 000 Ar / programa", "Hetsika misaraka manana fisoratana anarana manokana ny English Speaking Club."], ["Asa", "Fampandrosoana ny asa – lalana feno", "180 000 Ar", "12 herinandro. 165 000 Ar raha aloa manontolo mialoha. Module manokana: 25 000 Ar ho an’ny séance iray, 45 000 Ar ho an’ny roa, 60 000 Ar ho an’ny telo."], ["Leadership", "Fampandrosoana manokana sy fahaiza-miaina", "Hohamafisina ny sarany", "Lalana feno 12 herinandro na module manokana. Angataho an-tsoratra ny fepetra alohan’ny handoavana."], ["Manokana", "Anglisy teknika sy/na Business English", "125 000 Ar / volana", "Saran’olon-tokana ho an’ny Business English, BPO, teknika, maritime ary fifandraisana matihanina manokana."], ["Journalisme", "Asa fanaovan-gazety amin’ny anglisy", "90 000 Ar / volana", "Enim-bolana farafahakeliny, ahitana teoria, fampiharana tari-dalana ary asa eny an-kianja."], ["Fizahantany", "Anglisy ho an’ny fizahantany", "90 000 Ar / volana", "Tafiditra ny fanamafisana frantsay."], ["Hôtellerie", "Anglisy ho an’ny hôtellerie sy restauration", "90 000 Ar / volana", "Tafiditra ny fanamafisana frantsay."], ["Tanora", "Anglisy ho an’ny ankizy sy tanora", "35 000 Ar / volana", "Cours en ligne araka ny haavo sy ny toerana misy ao amin’ny groupe."], ["Fikambanana", "Fiofanana ho an’ny orinasa sy andrim-panjakana", "150 000 Ar / séance", "Séance en ligne 90 minitra, hatramin’ny 15 olona. Forfait séance valo: 1 100 000 Ar. Sur mesure: devis."], ["Club", "English Speaking Club", "20 000 Ar / volana", "Hetsika misaraka manana fisoratana anarana sy sarany manokana, na ho an’ny mpianatra misoratra amin’ny programa hafa aza."], ["Orientation", "Mila fanampiana hisafidy?", "Maimaim-poana", "Mifandraisa aminay alohan’ny fisoratana."]
    ],
    registration: { heading: "Atombohy ny dianao ho amin’ny fahombiazana amin’ny anglisy", intro: "Misokatra mandritra ny taona ny fangatahana fisoratana. Misy fampianarana en ligne sy mivantana eto Toamasina. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Hamafisinay an-tsoratra ny groupe, ny ora ary ny fepetra.", formTitle: "Safidio ny lalanao", beginnerTitle: "Anglisy ankapobeny", beginnerDetails: "Débutant ka hatramin’ny avancé • CEFR ho tari-dalana • visioconférence isaky ny Sabotsy amin’ny ora ifanarahan’ny mpampiofana sy ny cohorte • fisoratana anarana misaraka amin’ny Speaking Club", beginnerCta: "Hangataka toerana", specialistTitle: "Anglisy teknika sy Business English", specialistDetails: "Lalana manokana ho an’olon-tokana • votoaty mifanaraka amin’ny sehatra misy anao", specialistCta: "Hisafidy ity lalana ity", pricingCta: "Hijery ny saram-piofanana", detailedSummary: "Hijery ny formulaire fisoratana feno", detailedTitle: "Fangatahana amin’ny antsipiriany", notice: "Tsy mitahiry ity formulaire ity ny tranonkala. Manomana hafatra WhatsApp izy ary ianao no misafidy handefa izany.", submit: "Hanomana ny fangatahana amin’ny WhatsApp", help: "Mila fanampiana alohan’ny fisoratana?", process: "Rehefa voaray ny hafatrao dia hamafisinay an-tsoratra ny orientation, groupe, vola ary fepetra.", consent: "Novakiako ny politika momba ny tsiambaratelo ary ekeko ny hanomanana ity hafatra WhatsApp ity.", terms: "Fantatro fa voamarina ihany ny toerana sy fandoavana rehefa voaraiko ny fepetra an-tsoratra.", labels: ["Anarana feno", "Taona", "Laharana WhatsApp", "Adiresy email", "Tanàna / Toerana", "Haavo amin’ny teny anglisy", "Programa tiana", "Module fampandrosoana ny asa", "Module fampandrosoana manokana", "Cohorte na volana hanombohana tiana", "Faharetana tiana", "Format tiana", "Tanjona lehibe", "Hafatra fanampiny"], levels: ["Débutant", "Élémentaire", "Intermédiaire", "Intermédiaire avancé", "Avancé", "Tsy azoko antoka"], cohorts: ["Cohorte manaraka – fiandohan’ny Febroary 2027, ary fiandohan’ny volana manaraka", "Cohorte amin’ny volana manaraka – fiandohan’ny volana", "Daty malalaka / mila orientation aho"], durations: ["Araka ny programa / hohamafisina", "Séance manokana 1", "Séance manokana 2", "Séance manokana 3", "12 herinandro – lalana feno", "1 volana", "3 volana", "6 volana", "Mila orientation aho"], formats: ["Cours en ligne en groupe (6 ka hatramin’ny 15)", "Micro-cohorte manokana en ligne", "English Speaking Club ihany", "Fiofanana orinasa na andrim-panjakana en ligne", "Fampianarana mivantana eto Toamasina", "Tsy mbola azoko antoka"], goals: ["Asa", "Fandrosoana amin’ny asa", "Fianarana any ivelany", "Dia", "Business", "Fampandrosoana manokana", "Hafa"], select: "Safidio", messagePlaceholder: "Lazao ny tanjonao, fotoana malalaka na fanontanianao." }
  }
};

const conversionCopy = {
  fr: {
    swipe: "Sur téléphone, faites glisser les cartes horizontalement pour explorer.",
    faqTitle: "Questions fréquentes avant de commencer",
    faqs: [
      ["Où consulter les tarifs ?", "Tous les tarifs à jour sont regroupés sur la page <a href=\"tarifs.html\">Tarifs</a>."],
      ["Quand commence la prochaine cohorte ?", "Les cours en ligne et en présentiel sont proposés à Toamasina. Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. La place, la date et les horaires sont confirmés par écrit."],
      ["Que comprend l’anglais général ?", "Des leçons et exercices en semaine et une visioconférence pédagogique chaque samedi à une heure convenue entre le formateur et la cohorte. L’English Speaking Club est une activité distincte."],
      ["Quel cadre guide l’apprentissage ?", "L’anglais général suit une progression informée par le CECRL et centrée sur des objectifs communicatifs observables. Alliance Anglophone ne délivre pas de certification officielle du CECRL."],
      ["Quand faut-il payer ?", "Attendez la confirmation écrite du programme, du groupe, du montant et des conditions avant tout paiement."]
    ]
  },
  en: {
    swipe: "On a phone, swipe the cards horizontally to explore.",
    faqTitle: "Questions before you begin",
    faqs: [
      ["Where can I find the tuition fees?", "All current fees are listed on the <a href=\"pricing.html\">Pricing page</a>."],
      ["When does the next cohort begin?", "Online learning and in-person classes are available in Toamasina. New cohorts start in early February 2027, then at the beginning of each month. Your place, starting date, and timetable are confirmed in writing."],
      ["What does General English include?", "Guided learning during the week and a weekly Saturday videoconference at a time agreed between the trainer and cohort. The English Speaking Club is a separate activity."],
      ["What framework informs the learning?", "General English uses CEFR-informed progression focused on observable communicative goals. Alliance Anglophone does not award an official CEFR qualification."],
      ["When do I pay?", "Wait for written confirmation of the program, group, amount, and terms before making any payment."]
    ]
  },
  mg: {
    swipe: "Amin’ny finday, ahosoy miankavia na miankavanana ireo karatra mba hijerena azy rehetra.",
    faqTitle: "Fanontaniana mahazatra alohan’ny hanombohana",
    faqs: [
      ["Aiza no ahitana ny saram-piofanana?", "Ao amin’ny pejy <a href=\"saram-piofanana.html\">Saram-piofanana</a> no ahitana ny sarany rehetra."],
      ["Rahoviana no manomboka ny cohorte manaraka?", "Misy fampianarana en ligne sy mivantana eto Toamasina. Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Hamafisina an-tsoratra ny toerana, ny daty ary ny ora."],
      ["Inona no tafiditra amin’ny Anglisy ankapobeny?", "Lesona sy fanazaran-tena mandritra ny herinandro ary visioconférence pédagogique isaky ny Sabotsy amin’ny ora ifanarahan’ny mpampiofana sy ny cohorte. Hetsika misaraka ny English Speaking Club."],
      ["Inona no tari-dalana ampiasaina amin’ny fianarana?", "Ny Anglisy ankapobeny dia mampiasa ny CEFR ho tari-dalana ary mifantoka amin’ny tanjona mazava sy azo refesina amin’ny fifandraisana. Tsy manome mari-pahaizana CEFR ofisialy ny Alliance Anglophone."],
      ["Rahoviana no mandoa vola?", "Andraso ny fanamafisana an-tsoratra momba ny programa, groupe, vola ary fepetra alohan’ny handoavana."]
    ]
  }
};

const careerModules = {
  fr: ["Orientation professionnelle et bilan des compétences", "Définition des objectifs et plan de carrière", "Préparation ou révision de CV", "Rédaction d’une lettre de motivation", "Recherche d’emploi et compréhension des offres", "Profil LinkedIn et image professionnelle", "Réseautage et elevator pitch", "Préparation aux entretiens", "Simulation d’entretien avec retour personnalisé", "Autre besoin à préciser"],
  en: ["Career guidance and skills assessment", "Goal setting and career plan", "CV preparation or review", "Cover-letter writing", "Job search and understanding vacancies", "LinkedIn profile and professional image", "Networking and elevator pitch", "Interview preparation", "Mock interview with personalised feedback", "Another need to describe"],
  mg: ["Orientation matihanina sy bilan des compétences", "Fametrahana tanjona sy plan de carrière", "Fanomanana na fanitsiana CV", "Fanoratana lettre de motivation", "Fitadiavana asa sy fahazoana offre", "Profil LinkedIn sy endrika matihanina", "Réseautage sy elevator pitch", "Fanomanana entretien", "Simulation entretien miaraka amin’ny retour manokana", "Filàna hafa hazavaina"]
};

const personalModules = {
  fr: ["Leadership et influence positive", "Motivation, objectifs et passage à l’action", "Confiance en soi et expression personnelle", "Autodiscipline et habitudes positives", "Gestion du temps et productivité", "Intelligence émotionnelle", "Communication assertive", "Gestion du stress et résilience", "Prise de décision et résolution de problèmes", "Gestion des conflits", "Travail en équipe et collaboration", "Prise de parole en public", "Valeurs, intégrité et responsabilité", "Gestion financière personnelle de base", "Équilibre de vie et bien-être", "Autre besoin à préciser"],
  en: ["Leadership and positive influence", "Motivation, goals, and action", "Self-confidence and self-expression", "Self-discipline and positive habits", "Time management and productivity", "Emotional intelligence", "Assertive communication", "Stress management and resilience", "Decision-making and problem-solving", "Conflict management", "Teamwork and collaboration", "Public speaking", "Values, integrity, and responsibility", "Basic personal financial management", "Life balance and well-being", "Another need to describe"],
  mg: ["Leadership sy influence positive", "Motivation, tanjona ary fandraisana andraikitra", "Fahatokisan-tena sy fanehoan-kevitra", "Autodiscipline sy fahazarana tsara", "Fitantanana fotoana sy productivité", "Intelligence émotionnelle", "Communication assertive", "Fitantanana stress sy résilience", "Fanapahan-kevitra sy famahana olana", "Fitantanana conflit", "Fiaraha-miasa sy collaboration", "Fitenenana ampahibemaso", "Soatoavina, intégrité ary responsabilité", "Fitantanana vola manokana fototra", "Équilibre de vie sy bien-être", "Filàna hafa hazavaina"]
};

const registrationPrograms = {
  fr: ["Anglais général – Débutant (3 mois)", "Anglais général – Intermédiaire (3 mois)", "Anglais général – Avancé (3 mois)", "Anglais intensif – 1 mois", "Anglais pour enfants et adolescents", "Anglais des affaires et entrepreneuriat", "Anglais pour le tourisme", "Anglais pour l’hôtellerie et la restauration", "Anglais Call Center / BPO", "Anglais technique et maritime", "Anglais ONG et développement", "Anglais médical et communication en santé", ["Développement de carrière – parcours complet", "career"], ["Développement de carrière – module ciblé", "career"], ["Développement personnel – parcours complet", "personal"], ["Développement personnel – module ciblé", "personal"], "Formation des enseignants", "Journalisme pratique en anglais avec renforcement en français (6 mois minimum)", "English Speaking Club", "Formation en entreprise ou institution", "Je ne suis pas encore sûr(e)"],
  en: ["General English – Beginner (3 months)", "General English – Intermediate (3 months)", "General English – Advanced (3 months)", "Intensive English – 1 month", "English for Children and Teens", "Business English and Entrepreneurship", "English for Tourism", "English for Hospitality and Catering", "Call Center / BPO English", "Technical and Maritime English", "NGO and Development English", "Medical English and Healthcare Communication", ["Career Development – complete pathway", "career"], ["Career Development – targeted module", "career"], ["Personal Development – complete pathway", "personal"], ["Personal Development – targeted module", "personal"], "Teacher Training", "Practical Journalism in English with French Support (minimum 6 months)", "English Speaking Club", "Corporate or Institutional Training", "I am not sure yet"],
  mg: ["Anglisy ankapobeny – Débutant (3 volana)", "Anglisy ankapobeny – Intermédiaire (3 volana)", "Anglisy ankapobeny – Avancé (3 volana)", "Anglisy intensive – 1 volana", "Anglisy ho an’ny ankizy sy tanora", "Anglisy ho an’ny raharaham-barotra sy fandraharahana", "Anglisy ho an’ny fizahantany", "Anglisy ho an’ny hôtellerie sy restauration", "Anglisy Call Center / BPO", "Anglisy teknika sy maritime", "Anglisy ho an’ny ONG sy développement", "Anglisy ara-pitsaboana sy fifandraisana amin’ny fahasalamana", ["Fampandrosoana ny asa – lalana feno", "career"], ["Fampandrosoana ny asa – module manokana", "career"], ["Fampandrosoana manokana – lalana feno", "personal"], ["Fampandrosoana manokana – module manokana", "personal"], "Fampiofanana mpampianatra", "Asa fanaovan-gazety amin’ny anglisy miaraka amin’ny fanamafisana frantsay (6 volana farafahakeliny)", "English Speaking Club", "Fiofanana ho an’ny orinasa na andrim-panjakana", "Tsy mbola azoko antoka"]
};

function replaceMain(file, main) {
  const path = join(root, file);
  let content = readFileSync(path, "utf8");
  content = content.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, main);
  writeFileSync(path, content);
}

function whatsappHref(message) {
  return `https://wa.me/261349201200?text=${encodeURIComponent(message)}`;
}


const growthCopy = {
  fr: {
    kicker: "Anglais · Employabilité · Opportunités",
    title: "L’anglais pour le travail, les opportunités et la progression professionnelle.",
    lead: "Développez un anglais pratique et des compétences professionnelles grâce aux cours en ligne et en présentiel à Toamasina, pour les études, le travail et votre évolution de carrière.",
    trust: ["Inscriptions ouvertes toute l’année", "Nouvelles cohortes dès début février 2027, puis au début de chaque mois", "Cours en ligne et en présentiel à Toamasina", "Confirmation écrite avant paiement"],
    pathwaysTitle: "Quatre parcours clairs",
    pathwaysLead: "Commencez par votre objectif. Les parcours spécialisés restent disponibles sans surcharger votre choix initial.",
    pathways: [
      ["Anglais général", "De débutant à avancé, avec pratique orale, intensif et options jeunes. L’English Speaking Club est une activité distincte.", "general"],
      ["Anglais pour le travail", "CV, entretiens, confiance professionnelle, communication et compétences d’employabilité.", "work"],
      ["Anglais professionnel", "Business, tourisme, BPO, ONG, maritime, santé, enseignement et autres secteurs.", "professional"],
      ["Organisations & équipes", "Formation sur mesure pour entreprises, ONG, écoles, institutions et projets.", "partners"]
    ],
    howTitle: "Comment commencer",
    steps: [
      ["1. Choisissez votre objectif", "Consultez les quatre familles et le détail des programmes."],
      ["2. Demandez votre place", "Indiquez votre niveau, votre objectif et votre disponibilité."],
      ["3. Recevez la confirmation écrite", "Programme, date, horaires, montant et conditions sont confirmés avant tout paiement."]
    ],
    impactTitle: "Un cadre d’impact fondé sur des preuves",
    impactBody: "Nous suivons la progression linguistique, l’employabilité et l’accès aux opportunités. Les résultats chiffrés ne sont publiés qu’après collecte et vérification.",
    impactCta: "Voir notre cadre d’impact",
    partnerTitle: "Pour les organisations",
    partnerBody: "Construisez une formation adaptée à votre équipe, vos bénéficiaires ou votre projet.",
    partnerCta: "Demander une proposition",
    volunteerTitle: "Contribuer comme bénévole",
    volunteerBody: "Choisissez un rôle, un engagement réaliste et un processus de candidature clair.",
    volunteerCta: "Voir les rôles bénévoles",
    faqTitle: "Avant de commencer",
    faqs: [
      ["Quand commence la prochaine cohorte ?", "Les nouvelles cohortes commencent début février 2027, puis au début de chaque mois. Des cours en ligne et en présentiel sont proposés à Toamasina. La place et les horaires sont confirmés par écrit."],
      ["Comment choisir le bon programme ?", "Commencez par la famille correspondant à votre objectif. Si vous hésitez, indiquez votre besoin dans la demande et nous vous orienterons."],
      ["Quand dois-je payer ?", "Uniquement après avoir reçu la confirmation écrite du programme, du groupe, du montant et des conditions applicables."],
      ["Le CECRL est-il utilisé ?", "Oui, l’anglais général suit une progression informée par le CECRL avec des objectifs communicatifs observables. Alliance Anglophone ne délivre pas de certification CECRL officielle."]
    ],
    finalTitle: "Choisissez votre prochaine étape",
    links: { impact: "impact.html", volunteer: "benevolat.html", partners: "partenaires.html" },
    families: [
      ["general", "1. Anglais général", "Construire une base solide, progresser en communication et pratiquer régulièrement.", [0,1,12,14]],
      ["work", "2. Anglais pour le travail", "Renforcer l’employabilité, la confiance et la préparation professionnelle.", [8,9]],
      ["professional", "3. Anglais professionnel et sectoriel", "Développer la communication adaptée à un métier ou un secteur.", [2,3,4,5,6,7,10,11,13]],
      ["partners", "4. Organisations & équipes", "Construire une formation personnalisée pour une équipe, une institution ou un projet.", [15]]
    ],
    programsTitle: "Des programmes organisés autour de quatre objectifs",
    programsLead: "Tous les programmes restent disponibles. Ils sont regroupés pour vous aider à trouver plus vite le parcours adapté. L’anglais général suit une progression informée par le CECRL, centrée sur des objectifs communicatifs observables.",
    familySwipe: "Sur téléphone, faites glisser les cartes de chaque famille pour explorer."
  },
  en: {
    kicker: "English · Employability · Opportunity",
    title: "English for work, opportunity, and career growth.",
    lead: "Build practical English and professional skills through online learning and in-person classes in Toamasina, for study, work, and career growth.",
    trust: ["Registration open year-round", "New cohorts from early February 2027, then at the beginning of each month", "Online and in-person classes in Toamasina", "Written confirmation before payment"],
    pathwaysTitle: "Four clear pathways",
    pathwaysLead: "Start with your goal. Specialist options remain available without making the first choice overwhelming.",
    pathways: [
      ["General English", "Beginner to advanced, with speaking practice, intensive learning and youth options. English Speaking Club is a separate activity.", "general"],
      ["English for Work", "CVs, interviews, professional confidence, workplace communication, and employability skills.", "work"],
      ["Professional English", "Business, tourism, BPO, NGOs, maritime, health, teaching, and other sector pathways.", "professional"],
      ["Organizations & Teams", "Tailored training for companies, NGOs, schools, institutions, and projects.", "partners"]
    ],
    howTitle: "How to get started",
    steps: [
      ["1. Choose your goal", "Explore the four families and the detailed programs."],
      ["2. Request your place", "Share your level, goal, and availability."],
      ["3. Receive written confirmation", "Program, date, timetable, amount, and terms are confirmed before any payment."]
    ],
    impactTitle: "An evidence-based impact framework",
    impactBody: "We track language progress, employability, and access to opportunity. Numerical results are published only after collection and verification.",
    impactCta: "View our impact framework",
    partnerTitle: "For organizations",
    partnerBody: "Build training suited to your team, participants, or project.",
    partnerCta: "Request a proposal",
    volunteerTitle: "Contribute as a volunteer",
    volunteerBody: "Choose a defined role, a realistic commitment, and a clear application process.",
    volunteerCta: "View volunteer roles",
    faqTitle: "Before you begin",
    faqs: [
      ["When does the next cohort begin?", "New cohorts start in early February 2027, then at the beginning of each month. Online learning and in-person classes are available in Toamasina. Your place and timetable are confirmed in writing."],
      ["How do I choose the right program?", "Start with the pathway that matches your goal. If you are unsure, describe your need in the request and we will help orient you."],
      ["When should I pay?", "Only after receiving written confirmation of the program, group, amount, and applicable terms."],
      ["Do you use the CEFR?", "Yes. General English uses CEFR-informed progression with observable communicative goals. Alliance Anglophone does not award an official CEFR qualification."]
    ],
    finalTitle: "Choose your next step",
    links: { impact: "impact.html", volunteer: "volunteer.html", partners: "partners.html" },
    families: [
      ["general", "1. General English", "Build a strong foundation, improve communication, and practise consistently.", [0,1,12,14]],
      ["work", "2. English for Work", "Strengthen employability, confidence, and professional readiness.", [8,9]],
      ["professional", "3. Professional and Sector English", "Develop communication for a specific profession or sector.", [2,3,4,5,6,7,10,11,13]],
      ["partners", "4. Organizations & Teams", "Build tailored training for a team, institution, or project.", [15]]
    ],
    programsTitle: "Programs organized around four goals",
    programsLead: "Every program remains available. They are grouped to help you find the most relevant pathway faster. General English follows CEFR-informed progression focused on observable communicative goals.",
    familySwipe: "On a phone, swipe the cards in each family to explore."
  },
  mg: {
    kicker: "Anglisy · Employability · Fahafahana",
    title: "Anglisy ho an’ny asa, fahafahana ary fandrosoana matihanina.",
    lead: "Ampivoaro ny anglisy azo ampiasaina sy ny fahaiza-manao matihanina amin’ny alalan’ny fampianarana en ligne sy mivantana eto Toamasina, ho an’ny fianarana, asa ary fandrosoana matihanina.",
    trust: ["Misokatra mandritra ny taona ny fisoratana", "Cohorte vaovao manomboka amin’ny fiandohan’ny Febroary 2027, ary amin’ny fiandohan’ny volana manaraka avy eo", "Fampianarana en ligne sy mivantana eto Toamasina", "Fanamafisana an-tsoratra alohan’ny fandoavana"],
    pathwaysTitle: "Lalana efatra mazava",
    pathwaysLead: "Atombohy amin’ny tanjonao. Mbola azo fidina avokoa ireo programa manokana nefa tsy manasarotra ny safidy voalohany.",
    pathways: [
      ["Anglisy ankapobeny", "Débutant ka hatramin’ny avancé, miaraka amin’ny pratique orale, intensif ary options ho an’ny tanora. Hetsika misaraka ny English Speaking Club.", "general"],
      ["Anglisy ho an’ny asa", "CV, entretien, fahatokisana matihanina, fifandraisana ary fahaiza-manao employability.", "work"],
      ["Anglisy matihanina", "Business, tourisme, BPO, ONG, maritime, santé, enseignement ary sehatra hafa.", "professional"],
      ["Organisation & ekipa", "Fiofanana namboarina ho an’ny orinasa, ONG, sekoly, institution ary projet.", "partners"]
    ],
    howTitle: "Ahoana no hanombohana",
    steps: [
      ["1. Safidio ny tanjonao", "Jereo ireo sokajy efatra sy ny antsipirian’ny programa."],
      ["2. Mangataha toerana", "Lazao ny haavonao, tanjonao ary fotoana malalaka anananao."],
      ["3. Raiso ny fanamafisana an-tsoratra", "Hamafisina ny programa, daty, ora, vola ary fepetra alohan’ny fandoavana."]
    ],
    impactTitle: "Rafitra fiantraikany miorina amin’ny porofo",
    impactBody: "Arahinay ny fandrosoana amin’ny fiteny, employability ary fidirana amin’ny fahafahana. Tsy avoaka ny tarehimarika raha tsy voaangona sy voamarina.",
    impactCta: "Hijery ny rafitra fiantraikany",
    partnerTitle: "Ho an’ny organisation",
    partnerBody: "Manamboara fiofanana mifanaraka amin’ny ekipanao, mpandray anjara na projet-nao.",
    partnerCta: "Hangataka proposition",
    volunteerTitle: "Handray anjara ho bénévole",
    volunteerBody: "Safidio ny rôle, engagement azo tanterahina ary processus candidature mazava.",
    volunteerCta: "Hijery rôles bénévole",
    faqTitle: "Alohan’ny hanombohana",
    faqs: [
      ["Rahoviana no manomboka ny cohorte manaraka ?", "Hanomboka amin’ny fiandohan’ny Febroary 2027 ny cohorte vaovao, ary amin’ny fiandohan’ny volana manaraka avy eo. Misy fampianarana en ligne sy mivantana eto Toamasina. Hamafisina an-tsoratra ny toerana sy ny ora."],
      ["Ahoana no hisafidianana ny programa mety ?", "Atombohy amin’ny sokajy mifanaraka amin’ny tanjonao. Raha tsy azonao antoka dia soraty ao amin’ny fangatahana ny filànao dia hanoro lalana izahay."],
      ["Rahoviana no mandoa vola ?", "Rehefa voaray ihany ny fanamafisana an-tsoratra momba ny programa, groupe, vola ary fepetra ampiharina."],
      ["Mampiasa CEFR ve ianareo ?", "Eny. Ny Anglisy ankapobeny dia mampiasa ny CEFR ho tari-dalana miaraka amin’ny tanjona fifandraisana azo jerena. Tsy manome certification CEFR ofisialy ny Alliance Anglophone."]
    ],
    finalTitle: "Safidio ny dingana manaraka",
    links: { impact: "fiantraikany.html", volunteer: "asa-an-tsitrapo.html", partners: "mpiara-miombon-antoka.html" },
    families: [
      ["general", "1. Anglisy ankapobeny", "Manorina fototra mafy, manatsara ny fifandraisana ary manao pratique tsy tapaka.", [0,1,12,14]],
      ["work", "2. Anglisy ho an’ny asa", "Manamafy employability, fahatokisana ary fiomanana matihanina.", [8,9]],
      ["professional", "3. Anglisy matihanina sy sectoriel", "Mampivelatra fifandraisana mifanaraka amin’ny asa na sehatra iray.", [2,3,4,5,6,7,10,11,13]],
      ["partners", "4. Organisation & ekipa", "Manamboatra fiofanana manokana ho an’ny ekipa, institution na projet.", [15]]
    ],
    programsTitle: "Programa voalamina araka ny tanjona efatra",
    programsLead: "Mbola misy avokoa ny programa rehetra. Natambatra ho sokajy izy ireo mba hahitana haingana ny lalana mety. Ny Anglisy ankapobeny dia mampiasa ny CEFR ho tari-dalana ary mifantoka amin’ny tanjona fifandraisana azo jerena.",
    familySwipe: "Amin’ny finday, ahosoy ireo karatra isaky ny sokajy mba hijerena azy rehetra."
  }
};



const independentContact = {
  "en": {
    "email": "Email your request",
    "formEmail": "Prepare request by email",
    "consent": "I have read the privacy policy and agree to prepare this request for my chosen contact method.",
    "phone": "Phone / WhatsApp (optional)",
    "subject": "Alliance Anglophone – enrollment request",
    "emailNote": "Your email app will open with a draft for you to review and send."
  },
  "fr": {
    "email": "Envoyer votre demande par e-mail",
    "formEmail": "Préparer la demande par e-mail",
    "consent": "J’ai lu la politique de confidentialité et j’accepte de préparer cette demande via le canal choisi.",
    "phone": "Téléphone / WhatsApp (facultatif)",
    "subject": "Alliance Anglophone – demande d’inscription",
    "emailNote": "Votre messagerie s’ouvrira avec un brouillon à vérifier et à envoyer."
  },
  "mg": {
    "email": "Mandefasa fangatahana amin’ny mailaka",
    "formEmail": "Hanomana fangatahana amin’ny mailaka",
    "consent": "Novakiako ny politika momba ny tsiambaratelo ary ekeko ny hanomanana ity fangatahana ity amin’ny fomba fifandraisana nofidiko.",
    "phone": "Telefaonina / WhatsApp (tsy voatery)",
    "subject": "Alliance Anglophone – fangatahana fisoratana",
    "emailNote": "Hisokatra ny mailakao miaraka amin’ny hafatra azo jerena sy alefa."
  }
};
function emailEnrollmentLink(language, message) {
  const c = independentContact[language];
  return '<a class="aa-email-cta" data-event="email_enrollment" href="mailto:contact@allianceanglophone.mg?subject=' + encodeURIComponent(c.subject) + '&amp;body=' + encodeURIComponent(message) + '">' + c.email + '</a>';
}

function renderHome(language, c) {
  const h = c.home;
  const g = growthCopy[language];
  const studentHref = whatsappHref(h.primaryMessage);
  const pathways = g.pathways.map(([title, body, target]) => {
    const href = target === "partners" ? g.links.partners : `${c.links.programs}#${target}`;
    return `<article class="pathway-card"><h3>${title}</h3><p>${body}</p><a class="text-link" href="${href}">${target === "partners" ? g.partnerCta : h.viewPrograms}</a></article>`;
  }).join("");
  const trust = g.trust.map((item) => `<span>${item}</span>`).join("");
  const steps = g.steps.map(([title, body]) => `<article class="action-card"><h3>${title}</h3><p>${body}</p></article>`).join("");
  const faqs = g.faqs.map(([question, answer], index) => `<details class="faq-item"${index === 0 ? " open" : ""}><summary>${question}</summary><p>${answer}</p></details>`).join("");
  return `<main id="main-content">
    <section class="hero hero-home" aria-labelledby="hero-title"><div class="hero-content hero-home-content"><p class="hero-kicker">${g.kicker}</p><h1 id="hero-title">${g.title}</h1><p class="hero-lead">${g.lead}</p><div class="btn-row"><a class="btn btn-primary js-intake-cta" data-event="registration_view" href="${c.links.registration}">${h.primary}</a><a class="btn btn-secondary" data-event="programs_view" href="${c.links.programs}">${h.viewPrograms}</a></div><p class="aa-email-line">${emailEnrollmentLink(language, h.primaryMessage)}</p><p class="hero-meta">${g.trust[1]}. ${g.trust[3]}.</p></div></section>
    <section class="trust-strip" aria-label="${g.pathwaysTitle}">${trust}</section>
    <section class="section-white"><div class="section-title"><h2>${g.pathwaysTitle}</h2><p>${g.pathwaysLead}</p></div><div class="pathway-grid">${pathways}</div></section>
    <section><div class="section-title"><h2>${g.howTitle}</h2></div><div class="steps-grid">${steps}</div></section>
    <section class="section-white"><div class="two-col"><div><h2>${g.impactTitle}</h2><p>${g.impactBody}</p><a class="btn btn-secondary" data-event="impact_view" href="${g.links.impact}">${g.impactCta}</a></div><aside class="trust-note">${g.impactBody}</aside></div></section>
    <section><div class="action-grid"><article class="action-card"><h2>${g.partnerTitle}</h2><p>${g.partnerBody}</p><a class="btn btn-primary" data-event="partner_interest" href="${g.links.partners}">${g.partnerCta}</a></article><article class="action-card"><h2>${g.volunteerTitle}</h2><p>${g.volunteerBody}</p><a class="btn btn-secondary" data-event="volunteer_interest" href="${g.links.volunteer}">${g.volunteerCta}</a></article></div></section>
    <section class="faq-section"><div class="section-title"><h2>${g.faqTitle}</h2></div><div class="faq-list">${faqs}</div></section>
    <section class="cta"><h2>${g.finalTitle}</h2><div class="btn-row" style="justify-content:center"><a class="btn btn-primary js-intake-cta" data-event="registration_view" href="${c.links.registration}">${h.primary}</a><a class="btn btn-secondary" data-event="partner_interest" href="${g.links.partners}">${g.partnerCta}</a><a class="btn btn-secondary" data-event="volunteer_interest" href="${g.links.volunteer}">${g.volunteerCta}</a></div><p class="aa-email-line">${emailEnrollmentLink(language, h.primaryMessage)}</p></section>
  </main>`;
}


const auditAcademy = {
  "en": {
    "title": "Audit & QHSE Training Academy",
    "status": "Proposed training division · In development",
    "lead": "Learn to audit. Communicate with confidence. Develop practical skills informed by international standards.",
    "flag": "Practical Internal Auditor Training",
    "desc": "For students, job seekers, supervisors and professionals. Learn audit planning, interviews, evidence collection, nonconformities, reporting, corrective actions and follow-up through practical simulations.",
    "tracks": [
      [
        "Audit fundamentals and practical techniques",
        "Planning, checklists, interviews, evidence, reporting and follow-up."
      ],
      [
        "QHSE management",
        "Quality, occupational health and safety, environment, risk assessment and continuous improvement."
      ],
      [
        "Management systems and food safety",
        "Planned topics include ISO 9001, ISO 14001, ISO 45001, ISO 19011 guidance, FSSC 22000 and BRCGS Packaging Materials."
      ],
      [
        "Integrated Professional English",
        "Audit vocabulary, interviews, safety instructions, technical documents and report writing throughout training."
      ]
    ],
    "note": "Course dates, fees, entry requirements and certificate arrangements are not yet confirmed. These are proposed training programmes, not accredited auditor qualifications.",
    "cta": "Ask about future training"
  },
  "fr": {
    "title": "Académie de formation en audit et QHSE",
    "status": "Pôle de formation en préparation",
    "lead": "Apprendre à auditer. Communiquer avec confiance. Développer des compétences pratiques inspirées des référentiels internationaux.",
    "flag": "Formation pratique à l’audit interne",
    "desc": "Pour les étudiants, demandeurs d’emploi, superviseurs et professionnels. Planification, entretiens, collecte de preuves, non-conformités, rapports, actions correctives et suivi à travers des simulations.",
    "tracks": [
      [
        "Fondamentaux et techniques pratiques d’audit",
        "Planification, listes de contrôle, entretiens, preuves, rapports et suivi."
      ],
      [
        "Management QHSE",
        "Qualité, santé et sécurité au travail, environnement, évaluation des risques et amélioration continue."
      ],
      [
        "Systèmes de management et sécurité des aliments",
        "Thèmes envisagés : ISO 9001, ISO 14001, ISO 45001, lignes directrices ISO 19011, FSSC 22000 et BRCGS Packaging Materials."
      ],
      [
        "Anglais professionnel intégré",
        "Terminologie d’audit, entretiens, consignes de sécurité, documents techniques et rédaction de rapports tout au long de la formation."
      ]
    ],
    "note": "Les dates, tarifs, conditions d’admission et modalités de certification restent à confirmer. Ces formations envisagées ne constituent pas des qualifications d’auditeur accréditées.",
    "cta": "Se renseigner sur les futures formations"
  },
  "mg": {
    "title": "Akademia fiofanana momba ny audit sy QHSE",
    "status": "Sehatra fiofanana eo am-panomanana",
    "lead": "Mianara manao audit, mifandraisa amim-pahatokisana ary ampitomboy ny fahaiza-manao mifanaraka amin’ny tari-dalana iraisam-pirenena.",
    "flag": "Fiofanana azo ampiharina momba ny audit anatiny",
    "desc": "Ho an’ny mpianatra, mpitady asa, mpanara-maso ary matihanina. Fandaminana audit, dinidinika, fanangonana porofo, tsy fanarahan-dalàna na fenitra, tatitra, fanitsiana ary fanaraha-maso amin’ny alalan’ny fanazarana.",
    "tracks": [
      [
        "Fototra sy teknika fanaovana audit",
        "Fandaminana, lisitra fanamarinana, dinidinika, porofo, tatitra ary fanaraha-maso."
      ],
      [
        "Fitantanana QHSE",
        "Kalitao, fahasalamana sy fiarovana amin’ny asa, tontolo iainana, fanombanana loza ary fanatsarana mitohy."
      ],
      [
        "Rafitra fitantanana sy fiarovana ara-pahasalamana ny sakafo",
        "Lohahevitra kasaina: ISO 9001, ISO 14001, ISO 45001, tari-dalana ISO 19011, FSSC 22000 ary BRCGS Packaging Materials."
      ],
      [
        "Teny anglisy matihanina ampidirina amin’ny fiofanana",
        "Voambolana audit, dinidinika, toromarika fiarovana, antontan-taratasy teknika ary fanoratana tatitra."
      ]
    ],
    "note": "Mbola hofaritana ny daty, sarany, fepetra fidirana ary fanamarinana. Tsy mari-pahaizana ofisialy ho an’ny auditeur ireo fiofanana kasaina ireo.",
    "cta": "Manontany momba ny fiofanana ho avy"
  }
};

function renderPrograms(language, c) {
  const g = growthCopy[language];
  const cardFor = (index) => {
    const [tag, name, description] = c.programs[index];
    return `<article class="program-card"><span class="tag">${tag}</span><h3>${name}</h3><p>${description}</p><a class="btn btn-primary" data-event="program_select" href="${c.links.registration}?programme=${encodeURIComponent(name)}">${c.home.register}</a></article>`;
  };
  const families = g.families.map(([id, title, body, indices]) => `<section class="program-family" id="${id}"><div class="section-title"><h2>${title}</h2><p>${body}</p></div><p class="swipe-hint">${g.familySwipe}</p><div class="program-grid swipe-track">${indices.map(cardFor).join("\n")}</div></section>`).join("\n");
  const a = auditAcademy[language];
  const academy = `<section class="program-family" id="audit-qhse"><div class="section-title"><span class="tag">${a.status}</span><h2>${a.title}</h2><p>${a.lead}</p></div><article class="card"><h3>${a.flag}</h3><p>${a.desc}</p></article><div class="program-grid">${a.tracks.map(([title,body])=>`<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join('')}</div><div class="trust-note"><p>${a.note}</p><a class="btn btn-primary" href="${c.links.contact}">${a.cta}</a></div></section>`;
  const jump = g.families.map(([id, title]) => `<a href="#${id}">${title.replace(/^\d+\.\s*/, "")}</a>`).join("");
  return `<main id="main-content"><section class="page-hero"><h1>${g.programsTitle}</h1><p>${g.programsLead}</p></section><section class="section-white"><nav class="family-jump" aria-label="${g.programsTitle}"><a href="#audit-qhse">${a.title}</a>${jump}</nav></section>${academy}${families}<section><div class="trust-note">${c.home.trust}</div><div class="btn-row" style="margin-top:24px"><a class="btn btn-primary" data-event="pricing_view" href="${c.links.pricing}">${c.home.viewPricing}</a><a class="btn btn-secondary" data-event="partner_interest" href="${g.links.partners}">${g.partnerCta}</a></div></section></main>`;
}

function renderPricing(language, c) {
  const cards = c.prices.map(([tag, name, price, note], index) => `<article class="price-card${index === 0 ? " featured" : ""}"><div><span class="tag">${tag}</span><h3>${name}</h3><div class="price">${price}</div><p class="note">${note}</p></div><a class="btn btn-primary" href="${c.links.registration}?programme=${encodeURIComponent(name)}">${c.home.register}</a></article>`).join("\n");
  return `<main id="main-content"><section class="page-hero"><h1>${c.pricingHeading[0]}</h1><p>${c.pricingHeading[1]}</p></section><section class="section-white"><p class="swipe-hint">${conversionCopy[language].swipe}</p><div class="pricing-grid swipe-track">${cards}</div></section><section><div class="trust-note">${c.home.trust} <a href="${c.links.terms}">${c.links.terms.includes("conditions") ? "Lire les conditions" : c.links.terms.includes("terms") ? "Read the terms" : "Hamaky ny fepetra"}</a>.</div></section></main>`;
}

function options(items) {
  return items.map((item) => Array.isArray(item) ? `<option data-category="${item[1]}">${item[0]}</option>` : `<option>${item}</option>`).join("");
}

function field(id, label, control, full = false) {
  return `<div class="field${full ? " full" : ""}"><label for="${id}">${label}</label>${control}</div>`;
}

function renderRegistration(language, c) {
  const r = c.registration;
  const l = r.labels;
  const programOptions = options(registrationPrograms[language]);
  const beginnerHref = whatsappHref(c.home.primaryMessage);
  const form = [
    field("fullName", l[0], `<input type="text" id="fullName" autocomplete="name" required>`),
    field("age", l[1], `<input type="number" id="age" inputmode="numeric" autocomplete="off" required>`),
    field("whatsapp", independentContact[language].phone, `<input type="tel" id="whatsapp" autocomplete="tel" inputmode="tel" placeholder="+261 34 000 0000">`),
    field("email", l[3], `<input type="email" id="email" autocomplete="email">`),
    field("city", l[4], `<input type="text" id="city" autocomplete="address-level2">`),
    field("level", l[5], `<select id="level" required><option value="">${r.select}</option>${options(r.levels)}</select>`),
    field("program", l[6], `<select id="program" required><option value="">${r.select}</option>${programOptions}</select>`, true),
    `<div class="field full" id="careerModuleField" hidden><label for="careerModule">${l[7]}</label><select id="careerModule"><option value="">${r.select}</option>${options(careerModules[language])}</select></div>`,
    `<div class="field full" id="personalDevelopmentModuleField" hidden><label for="personalDevelopmentModule">${l[8]}</label><select id="personalDevelopmentModule"><option value="">${r.select}</option>${options(personalModules[language])}</select></div>`,
    field("cohort", l[9], `<select id="cohort" required><option value="">${r.select}</option>${options(r.cohorts)}</select>`, true),
    field("duration", l[10], `<select id="duration"><option value="">${r.select}</option>${options(r.durations)}</select>`),
    field("format", l[11], `<select id="format" required><option value="">${r.select}</option>${options(r.formats)}</select>`),
    field("goal", l[12], `<select id="goal" required><option value="">${r.select}</option>${options(r.goals)}</select>`),
    field("message", l[13], `<textarea id="message" rows="5" placeholder="${r.messagePlaceholder}"></textarea>`, true)
  ].join("\n");
  const specialistMessage = {
    fr: "Bonjour Alliance Anglophone,\n\nJe souhaite recevoir les modalités d’inscription au parcours individuel d’anglais technique ou des affaires. Merci de me confirmer le programme adapté à mon secteur, la prochaine date disponible, les horaires et les conditions d’inscription.",
    en: "Hello Alliance Anglophone,\n\nI would like the registration details for an individual Technical or Business English pathway. Please confirm the program suited to my sector, the next available starting date, timetable, and enrollment terms.",
    mg: "Salama Alliance Anglophone,\n\nTe hahazo ny antsipiriany momba ny fisoratana amin’ny Anglisy teknika na Business English ho an’olon-tokana aho. Mba hamafiso ny programa mifanaraka amin’ny sehatra misy ahy, ny daty manaraka misy toerana, ny ora ary ny fepetra fisoratana."
  }[language];
  const specialistHref = whatsappHref(specialistMessage);
  const quickPaths = `<div class="quick-path-grid">
    <article class="quick-path-card featured"><span class="tag">${r.beginnerTitle}</span><h3>${r.beginnerTitle}</h3><p>${r.beginnerDetails}</p><a class="quick-path-price-link" href="${c.links.pricing}">${r.pricingCta}</a><a class="btn btn-whatsapp js-intake-cta" href="${beginnerHref}">${r.beginnerCta}</a>${emailEnrollmentLink(language, c.home.primaryMessage)}</article>
    <article class="quick-path-card"><span class="tag">${r.specialistTitle}</span><h3>${r.specialistTitle}</h3><p>${r.specialistDetails}</p><a class="quick-path-price-link" href="${c.links.pricing}">${r.pricingCta}</a><a class="btn btn-whatsapp" href="${specialistHref}">${r.specialistCta}</a>${emailEnrollmentLink(language, specialistMessage)}</article>
  </div>`;
  const detailedForm = `<details class="full-registration"><summary>${r.detailedSummary}</summary><div class="section-title detailed-form-title"><h2>${r.detailedTitle}</h2><p>${r.process}</p></div><div class="layout"><div class="form-card"><div class="notice"><strong>${r.notice}</strong></div><form id="registrationForm"><div class="form-grid">${form}</div><label class="privacy-consent"><input type="checkbox" required><span>${independentContact[language].consent} <a href="${c.links.privacy}">${c.links.privacyLabel}</a></span></label><label class="privacy-consent"><input type="checkbox" required><span>${r.terms} <a href="${c.links.terms}">${c.links.termsLabel}</a></span></label><div class="aa-registration-actions"><button class="btn btn-whatsapp" type="submit">${r.submit}</button><button class="btn btn-secondary" type="submit" name="channel" value="email">${independentContact[language].formEmail}</button></div><p class="aa-email-line">${independentContact[language].emailNote}</p></form></div><aside class="side-card"><h3>${r.help}</h3><p>${r.process}</p><ul><li>WhatsApp: +261 34 920 1200</li><li>Email: contact@allianceanglophone.mg</li><li>${r.intro}</li></ul><a class="btn btn-secondary js-intake-cta" href="${beginnerHref}">${r.beginnerCta}</a></aside></div></details>`;
  return `<main id="main-content"><section class="page-hero"><h1>${r.heading}</h1><p>${r.intro}</p></section><section class="section-white"><div class="section-title"><h2>${r.formTitle}</h2><p>${r.process}</p></div>${quickPaths}${detailedForm}</section></main>`;
}

for (const [language, c] of Object.entries(locales)) {
  replaceMain(c.files.home, renderHome(language, c));
  replaceMain(c.files.programs, renderPrograms(language, c));
  replaceMain(c.files.pricing, renderPricing(language, c));
  replaceMain(c.files.registration, renderRegistration(language, c));

  const registrationPath = join(root, c.files.registration);
  let registration = readFileSync(registrationPath, "utf8");
  registration = registration.replace(/(<\/footer>)[\s\S]*?<script src="\.\.\/assets\/site-v2\.js"><\/script>/, `$1\n  <script src="../assets/registration-v2.js"></script>\n  <script src="../assets/site-v2.js"></script>`);
  writeFileSync(registrationPath, registration);
}

console.log("Generated concise home, complete program, pricing, and registration pages in three languages.");
