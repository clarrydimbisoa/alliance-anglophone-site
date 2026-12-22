import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const write=(p,s)=>writeFileSync(new URL(p,root),s);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const brand=' | Alliance Anglophone';
// Each tuple is path, page title, description, optional visible H1, optional homepage lead.
const pages=[
['en/index.html','English Courses in Toamasina, Madagascar','Learn practical English online or in person in Toamasina with general English, professional communication, and employability training.','Learn English for work, opportunity, and career growth.','Alliance Anglophone offers English courses and career-focused training online and in person in Toamasina, Madagascar. Build communication skills for study, work, and everyday life.'],
['fr/index.html','Cours d’anglais à Toamasina, Madagascar','Apprenez l’anglais en ligne ou en présentiel à Toamasina : anglais général, communication professionnelle et préparation à l’emploi.','Apprendre l’anglais pour le travail et les opportunités professionnelles','Alliance Anglophone propose des cours d’anglais et des formations orientées vers l’emploi, en ligne et en présentiel à Toamasina, Madagascar. Développez vos compétences pour les études, le travail et la vie quotidienne.'],
['mg/index.html','Fianarana teny anglisy eto Toamasina, Madagasikara','Mianara teny anglisy an-tserasera na mivantana eto Toamasina, ho an’ny fiainana andavanandro, ny asa ary ny fampandrosoana matihanina.','Mianara teny anglisy ho an’ny asa sy ny fandrosoana matihanina','Manolotra fampianarana teny anglisy sy fiofanana manomana amin’ny asa, an-tserasera na mivantana eto Toamasina, Madagasikara, ny Alliance Anglophone.'],
['en/programs.html','General and Professional English Programs in Madagascar','Explore general English, English for work, business, tourism, healthcare, technical communication, and training for organizations in Madagascar.','English programs for study, work, and professional development'],
['fr/programmes.html','Anglais général et professionnel à Madagascar','Découvrez les formations en anglais général, anglais pour le travail, affaires, tourisme, santé, communication technique et formations pour les organisations.','Nos programmes d’anglais général et professionnel'],
['mg/programa.html','Programa anglisy sy fiofanana matihanina eto Madagasikara','Jereo ny programa anglisy ho an’ny fiainana andavanandro, asa, fizahantany, fahasalamana, teknika ary fikambanana.','Programa anglisy ho an’ny fianarana sy ny asa'],
['en/about.html','About Our English Training Center in Toamasina','Meet the Alliance Anglophone team and discover our approach to practical English, employability, and professional development in Toamasina, Madagascar.'],
['fr/a-propos.html','Notre centre de formation en anglais à Toamasina','Découvrez l’équipe, l’histoire et l’approche pédagogique d’Alliance Anglophone, axée sur l’anglais pratique et l’employabilité à Madagascar.'],
['mg/momba-anay.html','Momba ny foibe fiofanana teny anglisy eto Toamasina','Fantaro ny tantara, ny ekipa ary ny fomba fampianaran’ny Alliance Anglophone, mifantoka amin’ny teny anglisy sy ny fiomanana amin’ny asa.'],
['en/pricing.html','English Course Fees in Madagascar','Compare published fees, durations, and training options. Confirm the program, schedule, and payment terms before enrolling.'],
['fr/tarifs.html','Tarifs des cours d’anglais à Madagascar','Consultez les tarifs, durées et modalités des formations. Le programme, les horaires et les conditions de paiement sont confirmés avant inscription.'],
['mg/saram-piofanana.html','Saram-pianarana anglisy eto Madagasikara','Jereo ny saram-piofanana, ny faharetany ary ny fepetra. Hamarininay an-tsoratra ny programa sy ny fandoavam-bola alohan’ny fisoratana.'],
['en/registration.html','Register for English Classes in Toamasina or Online','Request a place in an English program online or in person in Toamasina. Share your level, goals, and availability; receive written confirmation before payment.','Request a place in an English program'],
['fr/inscription.html','Inscription aux cours d’anglais à Toamasina ou en ligne','Demandez une place en formation d’anglais en ligne ou en présentiel à Toamasina. Précisez votre niveau, vos objectifs et vos disponibilités.','Demandez une place en formation d’anglais'],
['mg/fisoratana.html','Fisoratana amin’ny fiofanana anglisy eto Toamasina na an-tserasera','Mangataha toerana amin’ny fiofanana anglisy. Lazao ny haavon’ny fahaizanao, ny tanjonao ary ny fotoana ahafahanao mianatra.','Mangataha toerana amin’ny fiofanana anglisy'],
['en/contact.html','Contact Our English Training Center in Toamasina','Contact Alliance Anglophone about English classes online or in person in Toamasina, registration, professional training, and partnerships.'],
['fr/contact.html','Contact du centre de formation en anglais à Toamasina','Contactez Alliance Anglophone pour les cours d’anglais en ligne ou en présentiel à Toamasina, les inscriptions, les formations professionnelles et les partenariats.'],
['mg/fifandraisana.html','Fifandraisana amin’ny foibe fiofanana anglisy eto Toamasina','Mifandraisa amin’ny Alliance Anglophone momba ny fiofanana anglisy an-tserasera na mivantana, ny fisoratana ary ny fiaraha-miasa.'],
['en/partners.html','English Training for Organizations in Madagascar','Explore English and employability training for companies, NGOs, schools, institutions, and professional teams in Madagascar. Request a tailored proposal.'],
['fr/partenaires.html','Formation en anglais pour les organisations à Madagascar','Découvrez les formations en anglais et employabilité destinées aux entreprises, ONG, écoles et institutions. Demandez une proposition adaptée.'],
['mg/mpiara-miombon-antoka.html','Fiofanana anglisy ho an’ny fikambanana eto Madagasikara','Fiofanana teny anglisy sy fiomanana amin’ny asa ho an’ny orinasa, ONG, sekoly ary andrim-panjakana. Mangataha tolotra mifanaraka amin’ny filàna.']
];
function metadata(s,key,value,kind='name'){
 const re=new RegExp(`<meta\\b[^>]*\\b${kind}="${key}"[^>]*>`, 'i');
 const tag=`<meta ${kind}="${key}" content="${esc(value)}">`;
 return re.test(s)?s.replace(re,tag):s.replace('</head>',`  ${tag}\n</head>`);
}
for(const [p,title,desc,h1,lead] of pages){
 let s=read(p); const full=title+brand;
 s=s.replace(/<title>[\s\S]*?<\/title>/i,`<title>${esc(full)}</title>`);
 for(const k of ['description','twitter:description'])s=metadata(s,k,desc);
 s=metadata(s,'twitter:title',full);
 for(const k of ['og:title','og:image:alt'])s=metadata(s,k,full,'property');
 s=metadata(s,'og:description',desc,'property');
 if(h1)s=s.replace(/(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/i,`$1${esc(h1)}$2`);
 if(lead)s=s.replace(/(<p class="hero-lead">)[\s\S]*?(<\/p>)/i,`$1${esc(lead)}$2`);
 if(p.endsWith('/index.html')){
  s=s.replace(/\s*<script id="aa-website-schema"[\s\S]*?<\/script>/,'');
  const schema={'@context':'https://schema.org','@type':'WebSite',name:'Alliance Anglophone',url:'https://allianceanglophone.mg/',inLanguage:['en','fr','mg']};
  s=s.replace('</head>',`  <script id="aa-website-schema" type="application/ld+json">\n${JSON.stringify(schema,null,2)}\n  </script>\n</head>`);
 }
 write(p,s);
}
// Apply American spellings only to text, not identifiers, URLs, or attributes.
const spell={programme:'program',programmes:'programs',organisation:'organization',organisations:'organizations',centre:'center',centres:'centers',enrolment:'enrollment',enrol:'enroll',enrols:'enrolls',enrolled:'enrolled',recognised:'recognized',recognise:'recognize',colour:'color',colours:'colors',behaviour:'behavior',labour:'labor',traveller:'traveler',cancelled:'canceled',cancelling:'canceling',practise:'practice',specialised:'specialized',specialisation:'specialization',prioritise:'prioritize',personalised:'personalized',authorised:'authorized',anaesthesia:'anesthesia',anaesthesiologists:'anesthesiologists',counselling:'counseling',optimise:'optimize',standardise:'standardize'};
const american=t=>t.replace(new RegExp('\\b('+Object.keys(spell).join('|')+')\\b','gi'),m=>{const v=spell[m.toLowerCase()];return m[0]===m[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v;});
for(const file of readdirSync(new URL('en/',root)).filter(f=>f.endsWith('.html'))){
 const p='en/'+file; let s=read(p);
 // Preserve quoted material and formal names. No changes to legal/privacy pages.
 if(!['terms.html','privacy.html'].includes(file))s=s.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<[^>]+>|[^<]+/gi,t=>t.startsWith('<')?t:american(t));
 write(p,s);
}
console.log('Refined multilingual page metadata, homepage copy, and American English text.');
