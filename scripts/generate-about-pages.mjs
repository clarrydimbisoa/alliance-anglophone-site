import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const download = "mailto:contact@allianceanglophone.mg?subject=Team%20profile%20and%20media%20consent%20form";

const locales = {
  en: {
    file: "en/about.html", lang: "en", title: "About Us | Alliance Anglophone Team", description: "Meet the people developing Alliance Anglophone and learn how team and volunteer profiles are verified and published with consent.",
    heading: "About Alliance Anglophone", lead: "A learning initiative connecting practical English, employability, professional confidence, and access to opportunity.",
    storyTitle: "Who we are", story: ["Alliance Anglophone provides online learning opportunities and in-person classes in Toamasina, Madagascar. Our programmes connect language learning with communication, workplace readiness, and real professional goals.", "We are building the organisation progressively. We publish only roles that are genuinely assigned and only team profiles whose information has been checked and whose owner has agreed to publication."],
    valuesTitle: "How we work", values: [["Practical learning", "English is taught for real communication, study, work, and professional development."], ["Respect and inclusion", "Learners, volunteers, partners, and team members are treated with dignity."], ["Transparency", "Prices, programme status, responsibilities, and claims are communicated accurately."], ["Responsible visibility", "A person’s profile, image, voice, or story is published only with informed permission."]],
    teamTitle: "Our team", teamIntro: "Meet the professionals contributing to our specialized training programmes.",
    rolesTitle: "Roles that may be represented", roles: ["Programme coordination", "English teaching and facilitation", "Learner support and administration", "Career and employability support", "Communication and digital content", "Community outreach and volunteer support", "Partnerships and institutional relations"],
    joinTitle: "Joining or appearing on the team page", joinBody: "Being a volunteer or collaborator does not automatically require public visibility. Each person chooses which approved information may be displayed and may request a correction or withdrawal of future use.", downloadLabel: "Request the team profile and media-consent form", volunteerLabel: "Explore volunteer roles", volunteer: "volunteer.html"
  },
  fr: {
    file: "fr/a-propos.html", lang: "fr", title: "À propos | Équipe d’Alliance Anglophone", description: "Découvrez l’équipe qui développe Alliance Anglophone et la manière dont les profils des membres et bénévoles sont vérifiés et publiés avec leur accord.",
    heading: "À propos d’Alliance Anglophone", lead: "Une initiative de formation reliant anglais pratique, employabilité, confiance professionnelle et accès aux opportunités.",
    storyTitle: "Qui sommes-nous ?", story: ["Alliance Anglophone propose des possibilités d’apprentissage en ligne et des cours en présentiel à Toamasina, Madagascar. Nos programmes relient l’apprentissage linguistique à la communication, à la préparation au travail et à des objectifs professionnels concrets.", "Nous construisons l’organisation progressivement. Nous ne publions que les fonctions réellement attribuées et les profils dont les informations ont été vérifiées et dont la personne concernée a autorisé la publication."],
    valuesTitle: "Notre manière de travailler", values: [["Apprentissage pratique", "L’anglais est enseigné pour la communication réelle, les études, le travail et l’évolution professionnelle."], ["Respect et inclusion", "Les apprenants, bénévoles, partenaires et membres de l’équipe sont traités avec dignité."], ["Transparence", "Les tarifs, l’état des programmes, les responsabilités et les affirmations sont communiqués avec exactitude."], ["Visibilité responsable", "Le profil, l’image, la voix ou le témoignage d’une personne ne sont publiés qu’avec son consentement éclairé."]],
    teamTitle: "Notre équipe", teamIntro: "Découvrez les professionnels qui contribuent à nos formations spécialisées.",
    rolesTitle: "Fonctions pouvant être représentées", roles: ["Coordination des programmes", "Enseignement et animation en anglais", "Accompagnement des apprenants et administration", "Appui à l’employabilité et à la carrière", "Communication et contenus numériques", "Mobilisation communautaire et bénévolat", "Partenariats et relations institutionnelles"],
    joinTitle: "Rejoindre l’équipe ou apparaître sur cette page", joinBody: "Être bénévole ou collaborateur n’impose pas d’être publiquement visible. Chaque personne choisit les informations approuvées qui peuvent être affichées et peut demander une correction ou l’arrêt des utilisations futures.", downloadLabel: "Demander la fiche de profil et le formulaire de consentement média", volunteerLabel: "Découvrir les rôles bénévoles", volunteer: "benevolat.html"
  },
  mg: {
    file: "mg/momba-anay.html", lang: "mg", title: "Momba anay | Ekipa Alliance Anglophone", description: "Fantaro ny ekipa mampandroso ny Alliance Anglophone sy ny fomba fanamarinana ary famoahana ny profil rehefa nahazoana alalana.",
    heading: "Momba ny Alliance Anglophone", lead: "Fandraisana andraikitra mampifandray ny anglisy azo ampiharina, ny fahafahana mahazo asa, ny fahatokisana matihanina ary ny fahazoana fahafahana.",
    storyTitle: "Iza izahay?", story: ["Manolotra fampianarana en ligne sy fampianarana mivantana eto Toamasina, Madagasikara, ny Alliance Anglophone. Ampifandraisinay amin’ny fifandraisana, ny fiomanana amin’ny asa ary ny tanjona matihanina ny fianarana teny.", "Ny andraikitra tena nomena ihany no avoakanay. Ny profil olona iray dia avoaka rehefa voamarina ny mombamomba azy ary nanaiky an-tsitrapo izy."],
    valuesTitle: "Fomba fiasanay", values: [["Fianarana azo ampiharina", "Ampianarina ho an’ny fifandraisana tena izy, fianarana, asa ary fandrosoana matihanina ny anglisy."], ["Fanajana sy fampiatiana", "Hajaina amim-pahamendrehana ny mpianatra, mpilatsaka an-tsitrapo, mpiara-miombon’antoka ary ny ekipa."], ["Mangarahara", "Ampitaina marina ny sarany, ny satan’ny programa, ny andraikitra ary ny filazana rehetra."], ["Fampahafantarana tompon’andraikitra", "Ny profil, sary, feo na tantaran’olona dia avoaka rehefa nahazoana fanekena mazava." ]],
    teamTitle: "Ny ekipanay", teamIntro: "Fantaro ireo matihanina mandray anjara amin’ny fiofanana manokana atolotray.",
    rolesTitle: "Andraikitra mety haseho", roles: ["Fandrindrana programa", "Fampianarana sy fanamorana anglisy", "Fanohanana mpianatra sy fitantanana", "Fanohanana amin’ny asa sy carrière", "Fifandraisana sy votoaty nomerika", "Fampandraisana anjara ny fiarahamonina sy mpilatsaka an-tsitrapo", "Fiaraha-miasa sy fifandraisana amin’ny andrim-panjakana"],
    joinTitle: "Hiditra amin’ny ekipa na hiseho eto", joinBody: "Tsy voatery hiseho ampahibemaso ny mpilatsaka an-tsitrapo na mpiara-miasa. Ny olona tsirairay no misafidy ny vaovao azo aseho momba azy ary afaka mangataka fanitsiana na fampitsaharana ny fampiasana amin’ny ho avy.", downloadLabel: "Hangataka ny taratasy profil sy fanekena amin’ny media", volunteerLabel: "Hijery asa an-tsitrapo", volunteer: "asa-an-tsitrapo.html"
  }
};

const leadership = {
  en: { title: "Our story and leadership", history: "Established in Toamasina in December 2025, Alliance Anglophone grew out of the English Skills Booster initiative to connect English learning with professional development and employability.", role: "Co-Founder & Educational Programs Coordinator", bio: ["RANOELISON Dimbisoa Clarry is an educator, English trainer, translator and interpreter with more than 20 years of experience across language education, professional communication and cross-cultural facilitation.", "Since February 2024, his work with Mercy Ships in Toamasina has included medical interpretation, translation and health-training support. His professional journey also includes English proficiency assessment for Mediterranean Shipping Company (2016), multilingual communication in industrial environments associated with Ambatovy, and participation in the Malagasy translation of Hesperian Health Guides’ Where There Is No Doctor with HELP Madagascar (2010–2011).", "At Alliance Anglophone, he leads programme design, learner assessment, curriculum planning and career-oriented English training."], methodTitle: "Teaching and quality standards", method: "Our approach uses dialogues, role-plays, workplace simulations, listening, interviews and professional writing. Learning objectives and assessment are CEFR-informed, with an emphasis on practical communication and confidence.", certTitle: "International certification pathways", cert: "We aim to prepare learners for internationally recognised English certification opportunities. Alliance Anglophone does not claim to issue official CEFR qualifications or hold Cambridge accreditation." },
  fr: { title: "Notre histoire et notre direction", history: "Fondée à Toamasina en décembre 2025, Alliance Anglophone est issue de l’initiative English Skills Booster, afin de relier l’apprentissage de l’anglais au développement professionnel et à l’employabilité.", role: "Cofondateur et coordinateur des programmes éducatifs", bio: ["RANOELISON Dimbisoa Clarry est éducateur, formateur en anglais, traducteur et interprète. Il possède plus de vingt ans d’expérience dans l’enseignement des langues, la communication professionnelle et la facilitation interculturelle.", "Depuis février 2024, son activité auprès de Mercy Ships à Toamasina comprend l’interprétation médicale, la traduction et l’appui aux formations en santé. Son parcours inclut également l’évaluation des compétences en anglais pour Mediterranean Shipping Company (2016), la communication multilingue dans des environnements industriels liés à Ambatovy et la participation à la traduction malgache de Where There Is No Doctor de Hesperian Health Guides avec HELP Madagascar (2010–2011).", "Au sein d’Alliance Anglophone, il dirige la conception des programmes, l’évaluation des apprenants, la planification pédagogique et la formation en anglais orientée vers la carrière."], methodTitle: "Méthodes pédagogiques et qualité", method: "Notre approche repose sur les dialogues, les jeux de rôle, les simulations professionnelles, la compréhension orale, les entretiens et les écrits professionnels. Les objectifs et évaluations s’appuient sur le CECRL, en privilégiant la communication pratique et la confiance en soi.", certTitle: "Parcours vers les certifications internationales", cert: "Nous souhaitons préparer les apprenants à des possibilités de certification internationale en anglais. Alliance Anglophone ne prétend ni délivrer des qualifications officielles du CECRL ni détenir une accréditation Cambridge." },
  mg: { title: "Ny tantaranay sy ny mpitarika", history: "Niorina teto Toamasina tamin’ny volana Desambra 2025 ny Alliance Anglophone, ary nivoatra avy amin’ny English Skills Booster mba hampifandraisana ny fianarana anglisy amin’ny fampandrosoana matihanina sy ny fahafahana mahazo asa.", role: "Mpiara-manorina sy mpandrindra ny fandaharanasa fanabeazana", bio: ["RANOELISON Dimbisoa Clarry dia mpanabe, mpampiofana amin’ny teny anglisy, mpandika teny an-tsoratra sy am-bava. Manana traikefa mihoatra ny roapolo taona amin’ny fampianarana teny, ny fifandraisana matihanina ary ny fifandraisana eo amin’ny samy kolontsaina izy.", "Nanomboka tamin’ny Febroary 2024, ny asany niaraka tamin’ny Mercy Ships teto Toamasina dia nahitana fandikana teny eo amin’ny sehatry ny fitsaboana sy fanohanana ny fiofanana momba ny fahasalamana. Anisan’ny traikefany koa ny fanombanana ny fahaizana anglisy ho an’ny Mediterranean Shipping Company (2016), ny fifandraisana amin’ny fiteny maro teo amin’ny sehatry ny indostria mifandraika amin’i Ambatovy, ary ny fandraisana anjara tamin’ny fandikana amin’ny teny malagasy ny boky Where There Is No Doctor an’ny Hesperian Health Guides niaraka tamin’ny HELP Madagascar (2010–2011).", "Ao amin’ny Alliance Anglophone izy no mitarika ny famolavolana fandaharanasa, ny fanombanana ny mpianatra, ny fandaminana ny fampianarana ary ny fiofanana anglisy miompana amin’ny asa."], methodTitle: "Fomba fampianarana sy kalitao", method: "Mampiasa fifanakalozan-kevitra, filalaovana andraikitra, fanazarana amin’ny toe-javatra eny am-piasana, fihainoana, dinidinika ary fanoratana matihanina izahay. Mifototra amin’ny CEFR ny famaritana ny tanjona sy ny fanombanana, ka asongadina ny fifandraisana azo ampiharina sy ny fahatokisan-tena.", certTitle: "Fiomanana amin’ny fanamarinana iraisam-pirenena", cert: "Kendrenay ny hanomana ny mpianatra amin’ny fahafahana mahazo fanamarinana iraisam-pirenena momba ny anglisy. Tsy milaza ny Alliance Anglophone fa manome mari-pahaizana ofisialin’ny CEFR na manana fankatoavana ofisialy avy amin’i Cambridge." }
};

// Add only approved, fact-checked profiles. Each entry must have localized role and bio.
// Example structure (not published): { name, portrait, width, height, en: {role, bio}, fr: {...}, mg: {...} }
const teamMembers = [
  {
    name: "Dr ANDRIANTSOA Francklin",
    portrait: "../assets/dr-andriantsoa-francklin-portrait-v1.webp",
    width: 1312,
    height: 1199,
    en: {
      role: "Medical English & Healthcare Training Manager",
      bio: "Dr ANDRIANTSOA Francklin is a medical doctor with experience in infection prevention and control, clinical care, surgery, emergency medicine, pediatrics and community healthcare. Since 2024, he has served as an Infection Prevention and Control Assistant aboard the Africa Mercy with Mercy Ships, contributing to staff training, hygiene monitoring and patient education. His experience includes general surgery at CHU Analankininina (2020–2024) and medical volunteering with Operation Smile Madagascar (2017–2023). At Alliance Anglophone, he helps lead Medical English and Healthcare training by linking medical knowledge with practical communication for health professionals and learners."
    },
    fr: {
      role: "Responsable des formations en anglais médical et dans le domaine de la santé",
      bio: "Dr ANDRIANTSOA Francklin est médecin et possède une expérience en prévention et contrôle des infections, soins cliniques, chirurgie, médecine d’urgence, pédiatrie et santé communautaire. Depuis 2024, il exerce les fonctions d’assistant en prévention et contrôle des infections à bord de l’Africa Mercy, au sein de Mercy Ships, et contribue à la formation du personnel, au suivi de l’hygiène et à l’éducation des patients. Son parcours comprend également la chirurgie générale au CHU Analankininina (2020–2024) et des missions médicales bénévoles auprès d’Operation Smile Madagascar (2017–2023). Au sein d’Alliance Anglophone, il contribue à diriger les formations en anglais médical et dans le domaine de la santé, en reliant les connaissances médicales à la communication pratique pour les professionnels et les apprenants."
    },
    mg: {
      role: "Tompon’andraikitra amin’ny fiofanana amin’ny teny anglisy ara-pitsaboana sy ara-pahasalamana",
      bio: "Dr ANDRIANTSOA Francklin dia dokotera mpitsabo, manana traikefa amin’ny fisorohana sy fanaraha-maso ny aretina mifindra, ny fikarakarana ny marary, ny fandidiana, ny fitsaboana vonjy taitra, ny fitsaboana ny ankizy ary ny fahasalamam-bahoaka. Nanomboka tamin’ny 2024, dia mpanampy amin’ny fisorohana sy fanaraha-maso ny aretina mifindra ao amin’ny Africa Mercy, an’ny Mercy Ships, izy. Mandray anjara amin’ny fanofanana ny mpiasan’ny fahasalamana, ny fanaraha-maso ny fahadiovana ary ny fanabeazana ny marary izy. Niasa tao amin’ny sampana fandidiana ankapobeny ao amin’ny CHU Analankininina (2020–2024) ary nanao asa fitsaboana an-tsitrapo niaraka tamin’ny Operation Smile Madagascar (2017–2023) koa izy. Ao amin’ny Alliance Anglophone, izy dia manampy amin’ny fitarihana ny fiofanana amin’ny teny anglisy ara-pitsaboana sy ara-pahasalamana, mampifandray ny fahalalana ara-pitsaboana amin’ny fifandraisana azo ampiharina ho an’ny mpiasan’ny fahasalamana sy ny mpianatra."
    }
  },
  {
    name: "RAMIADANARIVO Tolotra Andoniaina Joseph",
    portrait: "../assets/joseph-ramiadanarivo-portrait-v1.webp",
    width: 1312,
    height: 1199,
    en: {
      role: "Technical English & Maintenance Training Manager",
      bio: "Joseph RAMIADANARIVO is a maintenance and transport professional with experience in vehicle mechanics, fleet support, logistics and workshop operations. Since February 2024, he has worked with Mercy Ships in infrastructure and vehicle maintenance, contributing alongside his team leader to the management of a fleet of 30 vehicles. He also has training in vehicle mechanics, freight forwarding and logistics. At Alliance Anglophone, he helps lead Technical English and Maintenance training by connecting practical English with workplace communication, safety and real technical environments."
    },
    fr: {
      role: "Responsable des formations en anglais technique et en maintenance",
      bio: "Joseph RAMIADANARIVO est un professionnel de la maintenance et du transport possédant une expérience en mécanique automobile, appui à la gestion de flotte, logistique et opérations en atelier. Depuis février 2024, il travaille auprès de Mercy Ships dans la maintenance des infrastructures et des véhicules, participant avec son responsable à la gestion d’une flotte de 30 véhicules. Il a également suivi des formations en mécanique automobile, transit et logistique. Au sein d’Alliance Anglophone, il contribue à diriger les formations en anglais technique et en maintenance, en reliant l’anglais pratique à la communication professionnelle, à la sécurité et aux environnements techniques réels."
    },
    mg: {
      role: "Tompon’andraikitra amin’ny fiofanana amin’ny teny anglisy teknika sy ny fikojakojana",
      bio: "Joseph RAMIADANARIVO dia matihanina amin’ny fikojakojana sy fitaterana, manana traikefa amin’ny mekanika fiara, fanohanana ny fitantanana andiana fiara, lozistika ary asa eny amin’ny atrikasa. Nanomboka tamin’ny Febroary 2024, dia niasa niaraka tamin’ny Mercy Ships izy tamin’ny fikojakojana fotodrafitrasa sy fiara, ary nandray anjara niaraka tamin’ny lehiben’ny ekipany tamin’ny fitantanana fiara miisa 30. Nanaraka fiofanana momba ny mekanika fiara, ny transit ary ny lozistika koa izy. Ao amin’ny Alliance Anglophone, izy dia manampy amin’ny fitarihana ny fiofanana amin’ny teny anglisy teknika sy ny fikojakojana, mampifandray ny teny anglisy azo ampiharina amin’ny fifandraisana eny am-piasana, ny fiarovana ary ny tontolo teknika tena izy."
    }
  },
  {
  "name": "Sylvain RAKOTOMAMONJY",
  "portrait": "../assets/sylvain-rakotomamonjy-portrait-v1.webp",
  "width": 800,
  "height": 800,
  "en": {
    "role": "Audit, QHSE & Professional English Training Manager",
    "experience": "Teaching; industrial quality and EHS management; food safety; production and packaging; preparation for certification audits; integrated management systems.",
    "languages": "French · English",
    "quote": "Alone, we can go fast; together, we can go further."
  },
  "fr": {
    "role": "Responsable des formations en audit, QHSE et anglais professionnel",
    "experience": "Enseignement ; management de la qualité et de l’EHS en industrie ; sécurité des aliments ; production et emballage ; préparation aux audits de certification ; systèmes de management intégrés.",
    "languages": "Français · Anglais",
    "quote": "Seul, on peut aller vite ; ensemble, on peut aller plus loin."
  },
  "mg": {
    "role": "Tompon’andraikitra amin’ny fiofanana momba ny audit, QHSE ary teny anglisy matihanina",
    "experience": "Fampianarana; fitantanana ny kalitao sy ny EHS eo amin’ny indostria; fiarovana ara-pahasalamana ny sakafo; famokarana sy famonosana vokatra; fiomanana amin’ny audit fanamarinana; rafitra fitantanana mirindra.",
    "languages": "Frantsay · Anglisy",
    "quote": "Raha irery dia afaka mandeha haingana; raha miaraka kosa dia afaka mandeha lavidavitra kokoa."
  }
},
{
  "name": "Odon Kostka TIHELLE",
  "portrait": "../assets/odon-kostka-tihelle-portrait-v1.webp",
  "width": 330,
  "height": 330,
  "en": {
    "role": "Tourism & English Training Manager",
    "bio": "Odon Kostka TIHELLE has professional experience in tourism and multicultural working environments. From 2013 to 2020, he worked as a tourist guide with Aventour Madagascar, accompanying international visitors, including Costa cruise ship passengers, and providing historical, cultural and environmental information. Since April 2023, he has served as president of the TARATRA Tour Guides Association. His background also includes operating room support and surgical instrument sterilization with Mercy Ships. At Alliance Anglophone, he will coordinate tourism and English training, combining practical tourism skills with English for tourist guiding, visitor assistance and intercultural communication. He speaks Malagasy, English, French and German."
  },
  "fr": {
    "role": "Responsable des formations en tourisme et en anglais",
    "bio": "Odon Kostka TIHELLE possède une expérience professionnelle dans le tourisme et les environnements de travail multiculturels. De 2013 à 2020, il a exercé comme guide touristique auprès d’Aventour Madagascar, accompagnant des visiteurs internationaux, notamment des passagers des navires de croisière Costa, et leur présentant des informations historiques, culturelles et environnementales. Depuis avril 2023, il préside l’association des guides touristiques TARATRA. Son parcours comprend également des activités d’assistance au bloc opératoire et de stérilisation des instruments chirurgicaux auprès de Mercy Ships. Au sein d’Alliance Anglophone, il coordonnera les formations en tourisme et en anglais, en associant les compétences pratiques du tourisme à l’anglais appliqué au guidage touristique, à l’accueil des visiteurs et à la communication interculturelle. Il parle malagasy, anglais, français et allemand."
  },
  "mg": {
    "role": "Mpiandraikitra ny fiofanana momba ny fizahantany sy ny teny anglisy",
    "bio": "Odon Kostka TIHELLE dia manana traikefa matihanina eo amin’ny sehatry ny fizahantany sy amin’ny fiaraha-miasa amin’ny olona samy hafa kolontsaina. Nanomboka tamin’ny taona 2013 ka hatramin’ny 2020, dia niasa ho mpitari-dalana ny mpizaha tany tao amin’ny Aventour Madagascar izy, niaraka tamin’ireo mpizaha tany vahiny, anisan’izany ireo mpandeha tamin’ny sambo fitsangantsanganana Costa, ary nampahafantatra azy ireo ny tantara, ny kolontsaina ary ny tontolo voajanahary. Filohan’ny fikambanan’ny mpitari-dalana mpizaha tany TARATRA izy nanomboka tamin’ny Aprily 2023 ka hatramin’izao. Manana traikefa amin’ny asa fanohanana ao amin’ny efitrano fandidiana sy ny fanadiovana ary fanamombana ny fitaovana fandidiana ao amin’ny Mercy Ships ihany koa izy. Ao amin’ny Alliance Anglophone, dia hiandraikitra ny fiofanana momba ny fizahantany sy ny teny anglisy izy, ka hampifandray ny fahaiza-manao eo amin’ny sehatry ny fizahantany amin’ny fampiasana ny teny anglisy amin’ny fitarihana mpizaha tany, ny fandraisana mpitsidika ary ny fifandraisana eo amin’ny olona samy hafa kolontsaina. Mahay teny malagasy, anglisy, frantsay ary alemà izy."
  }
},
  {
    name: "DIMBISOA Wendy Galvin",
    portrait: "../assets/dimbisoa-wendy-galvin-portrait-v1.webp",
    width: 800,
    height: 875,
    en: {
      role: "English Language Trainer",
      bio: "DIMBISOA Wendy Galvin is an English Language Trainer with TEFL training completed at US English Madagascar in 2024 and a Bachelor's Degree in Law from CNTMAD (2024). Her background includes independent French-to-English translation, continued English-language development, and participation in academic projects and presentations in English. At Alliance Anglophone, she supports practical English learning, communication skills and learner confidence through structured, accessible activities. She speaks English and French fluently."
    },
    fr: {
      role: "Formatrice en anglais",
      bio: "DIMBISOA Wendy Galvin est formatrice en anglais. Elle a suivi une formation TEFL auprès de US English Madagascar en 2024 et obtenu un Bachelor en droit au CNTMAD la même année. Son parcours comprend la traduction indépendante de textes du français vers l’anglais, le perfectionnement continu de ses compétences linguistiques ainsi que sa participation à des projets et présentations académiques en anglais. Au sein d’Alliance Anglophone, elle contribue à l’apprentissage pratique de l’anglais, au développement des compétences de communication et à la confiance des apprenants. Elle parle couramment l’anglais et le français."
    },
    mg: {
      role: "Mpampiofana amin’ny teny anglisy",
      bio: "DIMBISOA Wendy Galvin dia mpampiofana amin’ny teny anglisy. Nahavita fiofanana TEFL tao amin’ny US English Madagascar tamin’ny 2024 izy ary nahazo diplaoma Bachelor amin’ny Lalàna tao amin’ny CNTMAD tamin’io taona io ihany. Anisan’ny traikefany ny fandikana lahatsoratra avy amin’ny teny frantsay ho amin’ny teny anglisy, ny fanatsarana hatrany ny fahaizany miteny anglisy, ary ny fandraisana anjara tamin’ny tetikasa sy famelabelarana akademika amin’ny teny anglisy. Ao amin’ny Alliance Anglophone, izy dia mandray anjara amin’ny fampianarana anglisy azo ampiharina, ny fampivelarana ny fahaizana mifandray ary ny fanamafisana ny fahatokisan-tenan’ny mpianatra. Mahay miteny anglisy sy frantsay tsara izy."
    }
  },
  {
    name: "Ny Aina Frédérickah Betsiahilika",
    portrait: "../assets/ny-aina-frederickah-betsiahilika-portrait-v1.webp",
    width: 800,
    height: 1067,
    en: {
      role: "English Language Trainer & Medical Interpreter",
      bio: "Ny Aina Frédérickah Betsiahilika is an English Language Trainer and Medical Interpreter. She holds a Licence in French Studies from the University of Barikadimy (2020) and has experience teaching English at A1–A2 levels at LTC Training Centre in Toamasina (2023–2024). From 2024 to 2026, she worked as a translator/interpreter with Africa Mercy (Mercy Ships), translating medical and administrative documents and supporting communication between local healthcare professionals and international teams. In June 2025, she also interpreted during the Safe Obstetric Course for anaesthesia nurses and anaesthesiologists. She works in Malagasy, French and English."
    },
    fr: {
      role: "Formatrice en anglais et interprète médicale",
      bio: "Ny Aina Frédérickah Betsiahilika est formatrice en anglais et interprète médicale. Elle est titulaire d’une licence en études françaises de l’Université de Barikadimy (2020). Elle a enseigné l’anglais aux niveaux A1 et A2 au centre de formation LTC de Toamasina (2023–2024). De 2024 à 2026, elle a travaillé comme traductrice-interprète auprès d’Africa Mercy (Mercy Ships), en traduisant des documents médicaux et administratifs et en facilitant la communication entre les professionnels de santé locaux et les équipes internationales. En juin 2025, elle a également assuré l’interprétation lors du Safe Obstetric Course destiné aux infirmiers anesthésistes et aux anesthésiologistes. Elle travaille en malgache, en français et en anglais."
    },
    mg: {
      role: "Mpampiofana amin’ny teny anglisy sady mpandika teny am-bava ara-pitsaboana",
      bio: "Ny Aina Frédérickah Betsiahilika dia mpampiofana amin’ny teny anglisy sady mpandika teny am-bava ara-pitsaboana. Nahazo Licence momba ny fianarana teny frantsay tao amin’ny Oniversiten’i Barikadimy izy tamin’ny 2020. Nampianatra teny anglisy tamin’ny ambaratonga A1 sy A2 tao amin’ny LTC Training Centre eto Toamasina izy nandritra ny taona 2023–2024. Nanomboka tamin’ny 2024 ka hatramin’ny 2026, niasa ho mpandika teny an-tsoratra sy am-bava niaraka tamin’ny Africa Mercy (Mercy Ships) izy, nandika antontan-taratasy ara-pitsaboana sy ara-pitantanana ary nanamora ny fifandraisana teo amin’ireo mpiasan’ny fahasalamana eto an-toerana sy ny ekipa iraisam-pirenena. Tamin’ny Jona 2025, izy koa no nandika teny nandritra ny Safe Obstetric Course ho an’ny mpitsabo mpanampy mpanao fanatoranana sy ny mpitsabo manampahaizana manokana momba ny fanatoranana. Mampiasa ny teny malagasy, frantsay ary anglisy izy."
    }
  },
  {
  "name": "FANOMEZANTSOA Florent Bien-Aimé",
  "portrait": "../assets/bien-aime-fanomezantsoa-portrait-v1.webp",
  "width": 800,
  "height": 800,
  "en": {
    "role": "English Language Trainer & Medical Interpreter",
    "bio": "Florent Bien-Aimé FANOMEZANTSOA holds a bachelor's degree in Applied Languages from the University of Fianarantsoa (2024) and has completed English language teacher training and TEFL certification. He taught English at Diamond Private School (2023–2025) and worked as an English–Malagasy interpreter and translator with Mercy Ships Madagascar during 2025 and 2026, supporting communication with patients and international teams. His experience also includes English-language customer service. At Alliance Anglophone, he contributes to practical English training and communication skills development."
  },
  "fr": {
    "role": "Formateur en anglais et interprète médical",
    "bio": "Florent Bien-Aimé FANOMEZANTSOA est titulaire d’une licence en langues appliquées de l’Université de Fianarantsoa (2024) et a suivi une formation à l’enseignement de l’anglais, ainsi qu’une certification TEFL. Il a enseigné l’anglais à Diamond Private School (2023–2025), puis travaillé comme traducteur-interprète anglais–malgache auprès de Mercy Ships Madagascar en 2025 et 2026, facilitant les échanges avec les patients et les équipes internationales. Il possède également une expérience du service client en anglais. Au sein d’Alliance Anglophone, il contribue à la formation en anglais pratique et au développement des compétences de communication."
  },
  "mg": {
    "role": "Mpampiofana amin’ny teny anglisy sady mpandika teny am-bava ara-pitsaboana",
    "bio": "Florent Bien-Aimé FANOMEZANTSOA dia nahazo Licence amin’ny fiteny ampiharina tao amin’ny Oniversiten’i Fianarantsoa (2024), ary nanaraka fiofanana momba ny fampianarana teny anglisy sy fanamarinana TEFL. Nampianatra teny anglisy tao amin’ny Diamond Private School izy (2023–2025), ary niasa ho mpandika teny anglisy–malagasy niaraka tamin’ny Mercy Ships Madagascar tamin’ny 2025 sy 2026, nanamora ny fifandraisana tamin’ny marary sy ireo ekipa iraisam-pirenena. Manana traikefa amin’ny serivisy ho an’ny mpanjifa amin’ny teny anglisy koa izy. Ao amin’ny Alliance Anglophone, mandray anjara amin’ny fampianarana anglisy azo ampiharina sy ny fampivelarana ny fahaizana mifandray izy."
  }
},
  {
    name: "RAVOLAHASINA Chantiah Styveola",
    portrait: "../assets/ravolahasina-chantiah-styveola-portrait-v1.webp",
    width: 800,
    height: 849,
    en: {
      role: "Medical Room Manager & Social Reintegration Facilitator",
      bio: "RAVOLAHASINA Chantiah Styveola is a state-certified midwife and nurse with experience in maternal and newborn care, emergency assessment and first response, pre- and post-operative care, obstetric fistula care, community health, vaccination, and clinical supervision. Her professional experience includes Mercy Ships, the Toamasina Urban Municipality Ambulance Service, CMM Clinic, CSB1 Ambalamanasy, CSB2 Ambodiriana, IFSPA Toamasina, and Freedom from Fistula Foundation. At Alliance Anglophone, she will oversee the Medical Room, coordinating first aid, nursing care, basic health consultations and appropriate referrals. The room is designed for basic care and does not provide inpatient hospitalization. She will also facilitate the organisation's social reintegration programme."
    },
    fr: {
      role: "Responsable de l’espace de soins et facilitatrice du programme de réinsertion sociale",
      bio: "RAVOLAHASINA Chantiah Styveola est sage-femme diplômée d’État et infirmière. Elle possède une expérience en santé maternelle et néonatale, en évaluation des urgences et premiers soins, en soins pré- et postopératoires, en prise en charge des fistules obstétricales, en santé communautaire, en vaccination et en encadrement clinique. Son parcours comprend des fonctions auprès de Mercy Ships, du service d’ambulance de la Commune urbaine de Toamasina, de la Clinique CMM, du CSB1 d’Ambalamanasy, du CSB2 d’Ambodiriana, de l’IFSPA Toamasina et de Freedom from Fistula Foundation. Au sein d’Alliance Anglophone, elle sera responsable de l’espace de soins, où seront coordonnés les premiers secours, les soins infirmiers, les consultations de santé de base et l’orientation vers les services appropriés. Cet espace n’est pas destiné à l’hospitalisation. Elle facilitera également le programme de réinsertion sociale."
    },
    mg: {
      role: "Tompon’andraikitra amin’ny efitra fikarakarana ara-pahasalamana sy mpanamora ny fandaharan’asa fampidirana indray eo amin’ny fiarahamonina",
      bio: "RAVOLAHASINA Chantiah Styveola dia mpampivelona nahazo diplaoma ara-panjakana sady mpitsabo mpanampy. Manana traikefa amin’ny fikarakarana ny reny sy ny zaza vao teraka, fanombanana ny tranga maika sy ny vonjy taitra voalohany, fikarakarana alohan’ny sy aorian’ny fandidiana, fikarakarana ny fistule obstétricale, fahasalamam-bahoaka, fanaovam-baksiny ary fanaraha-maso ireo mpiofana ara-pahasalamana izy. Anisan’ny sehatra niasany ny Mercy Ships, ny Sampan-draharahan’ny Ambulance ao amin’ny Kaominina Ambonivohitr’i Toamasina, ny CMM Clinic, ny CSB1 Ambalamanasy, ny CSB2 Ambodiriana, ny IFSPA Toamasina ary ny Freedom from Fistula Foundation. Ao amin’ny Alliance Anglophone, izy no hiandraikitra ny efitra fikarakarana ara-pahasalamana, izay handrindra ny vonjy taitra voalohany, ny fikarakarana ataon’ny mpitsabo mpanampy, ny fakan-kevitra ara-pahasalamana fototra ary ny fanoroana ireo marary any amin’ny sampan-draharaha ara-pahasalamana mifanaraka amin’ny filàny. Tsy natao hampidirana marary hopitaly io toerana io. Izy koa no hanamora ny fandaharan’asa fampidirana indray eo amin’ny fiarahamonina."
    }
  }
];
const will = {
  "en": {
    "role": "Co-Founder & International Relations and Partnerships Manager",
    "bio": [
      "Will McHenry is an American professional whose LinkedIn profile identifies him as a Clinical Training Coordinator at Mercy Ships, in the Raleigh–Durham–Chapel Hill area of North Carolina.",
      "At Alliance Anglophone, he leads international outreach, develops relationships with prospective partners, and helps build connections with educational institutions, organizations, and professionals worldwide."
    ],
    "link": "View LinkedIn profile"
  },
  "fr": {
    "role": "Cofondateur et responsable des relations internationales et des partenariats",
    "bio": [
      "Will McHenry est un professionnel américain dont le profil LinkedIn indique une fonction de coordinateur de formation clinique auprès de Mercy Ships, dans la région de Raleigh–Durham–Chapel Hill, en Caroline du Nord.",
      "Au sein d’Alliance Anglophone, il pilote les relations internationales, développe les contacts avec les partenaires potentiels et contribue à établir des liens avec des établissements éducatifs, des organisations et des professionnels du monde entier."
    ],
    "link": "Consulter le profil LinkedIn"
  },
  "mg": {
    "role": "Mpiara-manorina sy tompon’andraikitra amin’ny fifandraisana iraisam-pirenena sy ny fiaraha-miasa",
    "bio": [
      "Will McHenry dia matihanina amerikanina. Araka ny profil LinkedIn-ny dia mpandrindra fiofanana ara-pitsaboana ao amin’ny Mercy Ships izy, ao amin’ny faritra Raleigh–Durham–Chapel Hill, Caroline du Nord.",
      "Ao amin’ny Alliance Anglophone izy no miandraikitra ny fifandraisana iraisam-pirenena, mitady mpiara-miombon’antoka ary mamolavola fifandraisana amin’ireo andrim-pampianarana, fikambanana ary matihanina maneran-tany."
    ],
    "link": "Hijery ny profil LinkedIn"
  }
};
const labels = {
 en: {history:'Our story', founder:'Meet our co-founders', experience:'Years of professional experience', languages:'Working languages', languageNames:'English · French · Malagasy', expertise:'Areas of expertise', skills:['English education','Professional communication','Medical interpretation','Learner assessment','Curriculum development','Employability training'], journey:'Professional journey', jobs:[['Mercy Ships','Healthcare communication and training support'],['Mediterranean Shipping Company','English proficiency assessment · 2016'],['Ambatovy-related assignments','Multilingual industrial communication'],['HELP Madagascar','Translation and project coordination · 2010–2011']]},
 fr: {history:'Notre histoire', founder:'Rencontrez nos cofondateurs', experience:'Ans d’expérience professionnelle', languages:'Langues de travail', languageNames:'Anglais · Français · Malagasy', expertise:'Domaines de compétence', skills:['Enseignement de l’anglais','Communication professionnelle','Interprétation médicale','Évaluation des apprenants','Conception pédagogique','Formation à l’employabilité'], journey:'Parcours professionnel', jobs:[['Mercy Ships','Communication en santé et appui aux formations'],['Mediterranean Shipping Company','Évaluation des compétences en anglais · 2016'],['Missions liées à Ambatovy','Communication industrielle multilingue'],['HELP Madagascar','Traduction et coordination de projet · 2010–2011']]},
 mg: {history:'Ny tantaranay', founder:'Fantaro ireo mpiara-manorina anay', experience:'Taona mahery niasana', languages:'Fiteny ampiasaina amin’ny asa', languageNames:'Anglisy · Frantsay · Malagasy', expertise:'Sehatra maha-matihanina', skills:['Fampianarana anglisy','Fifandraisana matihanina','Fandikana teny ara-pitsaboana','Fanombanana ny mpianatra','Famolavolana fandaharam-pampianarana','Fiomanana amin’ny asa'], journey:'Traikefa matihanina', jobs:[['Mercy Ships','Fifandraisana sy fanohanana fiofanana ara-pahasalamana'],['Mediterranean Shipping Company','Fanombanana ny fahaizana anglisy · 2016'],['Asa mifandraika amin’i Ambatovy','Fifandraisana amin’ny fiteny maro eo amin’ny indostria'],['HELP Madagascar','Fandikana teny sy fandrindrana tetikasa · 2010–2011']]}
};
const esc = v => String(v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function teamCards(lang) {
 return teamMembers.map(m => {
   const t = m[lang];
   if (!t || !m.name || !m.portrait || !m.width || !m.height || !t.role || !(t.bio || t.experience)) throw new Error('Incomplete approved team profile');
   return `<article class="aa-team-card"><img src="${esc(m.portrait)}" alt="${esc(m.name)}" width="${esc(m.width)}" height="${esc(m.height)}" loading="lazy" decoding="async"><div><h3>${esc(m.name)}</h3><p class="founder-role">${esc(t.role)}</p>${t.bio ? `<p>${esc(t.bio)}</p>` : `<h4>${({en:'Professional experience',fr:'Expérience professionnelle',mg:'Sehatra ananany traikefa'})[lang]}</h4><p>${esc(t.experience)}</p><p><strong>${({en:'Languages',fr:'Langues',mg:'Fiteny'})[lang]}:</strong> ${esc(t.languages)}</p><blockquote>${esc(t.quote)}</blockquote>`}</div></article>`;
 }).join('');
}
function page(c) {
  const l = leadership[c.lang];
  const a = labels[c.lang];
  const w = will[c.lang];
  const paragraphs = c.story.map((p) => `<p>${p}</p>`).join("");
  const values = c.values.map(([h, p]) => `<article class="card"><h3>${h}</h3><p>${p}</p></article>`).join("");
  return `<!DOCTYPE html><html lang="${c.lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${c.title}</title><meta name="description" content="${c.description}"><link rel="stylesheet" href="../assets/style-v2.css"><link rel="stylesheet" href="../assets/secondary-pages-v2.css"><link rel="stylesheet" href="../assets/about-leadership-v1.css?v=20261223-1"></head><body class="mission-page about-page"><header class="topbar"><a class="brand" href="index.html"><img src="../assets/logo-v2.webp" alt="Alliance Anglophone logo"><span>Alliance Anglophone</span></a><nav></nav></header><main id="main-content"><section class="page-hero"><h1>${c.heading}</h1><p>${c.lead}</p></section><section class="section-white"><div class="aa-wrap aa-intro"><div><h2>${c.storyTitle}</h2>${paragraphs}</div><div class="aa-history"><h2>${a.history}</h2><p>${l.history}</p></div></div></section><section class="aa-leadership"><div class="aa-wrap"><div class="section-title"><h2>${a.founder}</h2></div><article class="founder-profile aa-will-profile"><div class="aa-founder-side"><img class="founder-portrait" src="../assets/will-mchenry-portrait-v1.webp" alt="Will McHenry" width="800" height="800" loading="lazy" decoding="async"></div><div class="founder-bio"><h3>Will McHenry</h3><p class="founder-role">${esc(w.role)}</p>${w.bio.map(p=>`<p>${esc(p)}</p>`).join("")}<a class="text-link" href="https://www.linkedin.com/in/williammchenry22/" target="_blank" rel="noopener noreferrer">${esc(w.link)}</a></div></article><article class="founder-profile"><div class="aa-founder-side"><img class="founder-portrait" src="../assets/clarry-ranoelison-portrait-v1.webp" alt="RANOELISON Dimbisoa Clarry — ${l.role}" width="800" height="800" loading="lazy" decoding="async"><div class="aa-facts"><div><strong>20+</strong><span>${a.experience}</span></div><div><strong>3</strong><span>${a.languages}</span><small>${a.languageNames}</small></div></div></div><div class="founder-bio"><h3>RANOELISON Dimbisoa Clarry</h3><p class="founder-role">${l.role}</p>${l.bio.map(p => `<p>${p}</p>`).join("")}<h4>${a.expertise}</h4><ul class="aa-skills">${a.skills.map(skill=>`<li>${skill}</li>`).join('')}</ul></div></article><h3 class="aa-journey-title">${a.journey}</h3><div class="aa-journey">${a.jobs.map(([name,detail])=>`<article><h4>${name}</h4><p>${detail}</p></article>`).join('')}</div></div></section><section class="section-white"><div class="aa-wrap aa-quality"><article><h2>${l.methodTitle}</h2><p>${l.method}</p></article><article><h2>${l.certTitle}</h2><p>${l.cert}</p></article></div></section><section><div class="aa-wrap"><div class="section-title"><h2>${c.valuesTitle}</h2></div><div class="aa-values">${values}</div></div></section><section class="section-white" id="team"><div class="aa-wrap"><div class="section-title"><h2>${c.teamTitle}</h2><p>${c.teamIntro}</p></div>${teamMembers.length ? `<div class="aa-team-grid">${teamCards(c.lang)}</div>` : ''}</div></section><section><div class="aa-wrap"><div class="two-col"><div><h2>${c.rolesTitle}</h2><ul>${c.roles.map((r) => `<li>${r}</li>`).join("")}</ul></div><aside class="trust-note"><h2>${c.joinTitle}</h2><p>${c.joinBody}</p></aside></div><div class="btn-row"><a class="btn btn-primary" href="${download}">${c.downloadLabel}</a><a class="btn btn-secondary" href="${c.volunteer}">${c.volunteerLabel}</a></div></div></section></main><footer><p>© 2026 Alliance Anglophone.</p></footer><script src="../assets/site-v2.js?v=20261223-1" defer></script></body></html>\n`;
}

for (const c of Object.values(locales)) writeFileSync(join(root, c.file), page(c));
console.log("Generated multilingual About Us pages.");
