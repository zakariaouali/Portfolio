import type { Lang } from './content'

type Heading = [string, string]
interface Work { title: string; kind: string; text: string }

interface Ui {
  nav: [string, string][]
  menu: string
  roles: string[]
  intro: string
  place: string
  projects: string
  contact: string
  resume: string
  tech: string
  about: Heading
  bio: string[]
  facts: string
  factList: [string, string, string][]
  stats: [number, string][]
  skills: Heading
  skillGroups: [string, string][]
  work: Heading
  workText: string
  live: string
  film: string
  tryIt: string
  code: string
  more: string
  yesged: Work
  money: Work
  site: Heading
  steps: Heading
  path: Heading
  jobs: { when: string; role: string; at: string; points: string[] }[]
  studies: { when: string; role: string; at: string }[]
  education: string
  certs: Heading
  certsText: string
  verify: string
  close: string
  prev: string
  next: string
  faq: Heading
  touch: Heading
  touchText: string
  email: string
  phone: string
  location: string
  city: string
  name: string
  message: string
  send: string
  sendMail: string
  note: (name: string, text: string) => string
}

export const ui: Record<Lang, Ui> = {
  en: {
    nav: [['work', 'Projects'], ['prices', 'Prices'], ['skills', 'Skills'], ['about', 'About'], ['certificates', 'Certificates'], ['contact', 'Contact']],
    menu: 'Menu',
    roles: ['Full Stack Developer', 'Laravel, React and Next.js', 'Software Engineering Student'],
    intro: 'I design, build and launch websites that take bookings and orders, for businesses in Morocco and abroad.',
    place: 'Based in Marrakech, available for remote and freelance work',
    projects: 'View Projects', contact: 'Contact', resume: 'Resume',
    tech: 'Technologies I work with',
    about: ['About', 'Me'],
    bio: ['I’m an engineering student in Computer Science & Networks with a specialized diploma in Digital Development.', 'I’ve built a live marketplace, a bakery site in Barcelona and a medical appointment platform. I handle the design, the code and the launch.'],
    facts: 'Quick Facts',
    factList: [['Education', 'Engineering Cycle, Computer Science & Networks', 'EMSI, 2025 to present'], ['Latest internship', 'Maghreb Steel', 'Summer 2026'], ['Languages', 'Arabic, French, English', 'All three for work']],
    stats: [[10, 'certificates'], [7, 'projects shown here'], [3, 'languages'], [2, 'internships']],
    skills: ['Skills &', 'Expertise'],
    skillGroups: [['Frontend', 'What visitors see and touch'], ['Backend', 'Accounts, orders, bookings, APIs'], ['Databases', 'Data that stays organised'], ['Tools', 'From code to a live site']],
    work: ['Featured', 'Projects'],
    workText: 'Live client sites, full platforms and demos you can try.',
    film: 'Watch the film', tryIt: 'Try the demo',
    live: 'Live', code: 'Code', more: 'More on GitHub',
    yesged: { title: 'YesGED', kind: 'Internship at Yes to the Net', text: 'A platform where companies store, organise and secure their documents.' },
    money: { title: 'Money Mate', kind: 'Personal finance app', text: 'Income, budgets by envelope, savings goals and alerts in one place.' },
    site: ['See Your Website', 'Now'],
    steps: ['How It', 'Works'],
    path: ['Professional', 'Experience'],
    jobs: [
      { when: 'July 2026', role: 'Intern, Data Visualisation', at: 'Maghreb Steel', points: ['Redesigned the home dashboard and sign-in of an industrial monitoring app', 'Worked with ASP.NET MVC and Entity Framework on steelworks process data'] },
      { when: 'May to June 2025', role: 'Full Stack Developer Intern', at: 'Yes to the Net', points: ['Built a SaaS platform for document and data management', 'Worked on the backend, the frontend and the API with the team'] },
    ],
    studies: [
      { when: '2025 to present', role: 'Engineering Cycle, Computer Science & Networks', at: 'Moroccan School of Engineering Sciences' },
      { when: '2023 to 2025', role: 'Specialized Technician Diploma, Digital Development', at: 'ISTA NTIC Syba' },
      { when: '2023', role: 'Baccalaureate, Physical Sciences', at: 'Lycée Cady Ayad' },
    ],
    education: 'Education',
    certs: ['Certifications &', 'Credentials'],
    certsText: 'Select a certificate to see it full size.',
    verify: 'Verify on Coursera', close: 'Close', prev: 'Previous certificates', next: 'More certificates',
    faq: ['Common', 'Questions'],
    touch: ['Get In', 'Touch'],
    touchText: 'Tell me about your project. The message opens in WhatsApp, ready to send.',
    email: 'Email', phone: 'WhatsApp and phone', location: 'Location', city: 'Marrakech, Morocco',
    name: 'Your name', message: 'Your message', send: 'Send on WhatsApp', sendMail: 'Send by email',
    note: (n, m) => `Hello Zakaria${n ? `, I’m ${n}` : ''}. ${m || 'I saw your portfolio and I’d like to talk about a project.'}`,
  },
  fr: {
    nav: [['work', 'Projets'], ['prices', 'Tarifs'], ['skills', 'Compétences'], ['about', 'À propos'], ['certificates', 'Certificats'], ['contact', 'Contact']],
    menu: 'Menu',
    roles: ['Développeur Full Stack', 'Laravel, React et Next.js', 'Élève ingénieur en informatique'],
    intro: 'Je conçois, développe et mets en ligne des sites qui prennent des réservations et des commandes, au Maroc et à l’étranger.',
    place: 'Basé à Marrakech, disponible à distance et en freelance',
    projects: 'Voir mes projets', contact: 'Contact', resume: 'CV',
    tech: 'Les technologies que j’utilise',
    about: ['À propos', 'de moi'],
    bio: ['Je suis élève ingénieur en informatique et réseaux, avec un diplôme de technicien spécialisé en développement digital.', 'J’ai réalisé une place de marché en ligne, le site d’une pâtisserie à Barcelone et une plateforme de rendez-vous médicaux. Je m’occupe du design, du code et de la mise en ligne.'],
    facts: 'En bref',
    factList: [['Formation', 'Cycle ingénieur, informatique et réseaux', 'EMSI, depuis 2025'], ['Dernier stage', 'Maghreb Steel', 'Été 2026'], ['Langues', 'Arabe, français, anglais', 'Les trois au travail']],
    stats: [[10, 'certificats'], [7, 'projets présentés ici'], [3, 'langues'], [2, 'stages']],
    skills: ['Compétences &', 'expertise'],
    skillGroups: [['Frontend', 'Ce que vos visiteurs voient et touchent'], ['Backend', 'Comptes, commandes, réservations, API'], ['Bases de données', 'Des données bien organisées'], ['Outils', 'Du code au site en ligne']],
    work: ['Projets', 'à la une'],
    workText: 'Des sites clients en ligne, des plateformes complètes et des démos à essayer.',
    film: 'Voir le film', tryIt: 'Essayer la démo',
    live: 'Voir le site', code: 'Code', more: 'Plus sur GitHub',
    yesged: { title: 'YesGED', kind: 'Stage chez Yes to the Net', text: 'Une plateforme où les entreprises rangent, organisent et sécurisent leurs documents.' },
    money: { title: 'Money Mate', kind: 'Application de budget', text: 'Revenus, enveloppes, objectifs d’épargne et alertes au même endroit.' },
    site: ['Voyez votre site', 'maintenant'],
    steps: ['Comment ça', 'se passe'],
    path: ['Expérience', 'professionnelle'],
    jobs: [
      { when: 'Juillet 2026', role: 'Stagiaire, visualisation de données', at: 'Maghreb Steel', points: ['Refonte du tableau de bord et de la connexion d’une application de supervision industrielle', 'Travail avec ASP.NET MVC et Entity Framework sur les données de l’aciérie'] },
      { when: 'Mai à juin 2025', role: 'Développeur Full Stack stagiaire', at: 'Yes to the Net', points: ['Développement d’une plateforme SaaS de gestion de documents', 'Travail en équipe sur le backend, le frontend et l’API'] },
    ],
    studies: [
      { when: 'Depuis 2025', role: 'Cycle ingénieur, informatique et réseaux', at: 'École Marocaine des Sciences de l’Ingénieur' },
      { when: '2023 à 2025', role: 'Technicien spécialisé, développement digital', at: 'ISTA NTIC Syba' },
      { when: '2023', role: 'Baccalauréat, sciences physiques', at: 'Lycée Cady Ayad' },
    ],
    education: 'Formation',
    certs: ['Certificats &', 'formations'],
    certsText: 'Choisissez un certificat pour le voir en grand.',
    verify: 'Vérifier sur Coursera', close: 'Fermer', prev: 'Certificats précédents', next: 'Certificats suivants',
    faq: ['Questions', 'fréquentes'],
    touch: ['Parlons de', 'votre projet'],
    touchText: 'Décrivez votre projet. Le message s’ouvre dans WhatsApp, prêt à envoyer.',
    email: 'E-mail', phone: 'WhatsApp et téléphone', location: 'Adresse', city: 'Marrakech, Maroc',
    name: 'Votre nom', message: 'Votre message', send: 'Envoyer sur WhatsApp', sendMail: 'Envoyer par e-mail',
    note: (n, m) => `Bonjour Zakaria${n ? `, je suis ${n}` : ''}. ${m || 'J’ai vu votre portfolio et j’aimerais parler d’un projet.'}`,
  },
  ar: {
    nav: [['work', 'المشاريع'], ['prices', 'الأسعار'], ['skills', 'المهارات'], ['about', 'من أنا'], ['certificates', 'الشهادات'], ['contact', 'تواصل']],
    menu: 'القائمة',
    roles: ['مطور ويب متكامل', 'Laravel و React و Next.js', 'طالب مهندس في المعلوميات'],
    intro: 'أصمم وأطور وأنشر مواقع تستقبل الحجوزات والطلبات، للشركات في المغرب وخارجه.',
    place: 'مقيم في مراكش، متاح للعمل عن بعد والعمل الحر',
    projects: 'شاهد مشاريعي', contact: 'تواصل', resume: 'السيرة الذاتية',
    tech: 'التقنيات التي أعمل بها',
    about: ['من', 'أنا'],
    bio: ['طالب مهندس في المعلوميات والشبكات، وحاصل على دبلوم تقني متخصص في التطوير الرقمي.', 'أنجزت سوقا إلكترونيا يعمل الآن، وموقعا لمخبزة حلويات في برشلونة، ومنصة لحجز المواعيد الطبية. أتكفل بالتصميم والبرمجة والنشر.'],
    facts: 'باختصار',
    factList: [['الدراسة', 'سلك المهندس، معلوميات وشبكات', 'EMSI، منذ 2025'], ['آخر تدريب', 'Maghreb Steel', 'صيف 2026'], ['اللغات', 'العربية والفرنسية والإنجليزية', 'أعمل بها جميعا']],
    stats: [[10, 'شهادات'], [7, 'مشاريع معروضة هنا'], [3, 'لغات'], [2, 'تدريبان']],
    skills: ['المهارات', 'والخبرة'],
    skillGroups: [['الواجهة', 'ما يراه الزوار ويلمسونه'], ['الخلفية', 'الحسابات والطلبات والحجوزات'], ['قواعد البيانات', 'بيانات منظمة'], ['الأدوات', 'من الكود إلى موقع منشور']],
    work: ['أبرز', 'المشاريع'],
    workText: 'مواقع عملاء على الإنترنت، ومنصات كاملة، وعروض يمكنك تجربتها.',
    film: 'شاهد الفيديو', tryIt: 'جرب العرض',
    live: 'زيارة الموقع', code: 'الكود', more: 'المزيد على GitHub',
    yesged: { title: 'YesGED', kind: 'تدريب في Yes to the Net', text: 'منصة تحفظ فيها الشركات وثائقها وتنظمها وتؤمنها.' },
    money: { title: 'Money Mate', kind: 'تطبيق للميزانية الشخصية', text: 'المداخيل والميزانيات وأهداف الادخار والتنبيهات في مكان واحد.' },
    site: ['شاهد موقعك', 'الآن'],
    steps: ['كيف', 'نعمل'],
    path: ['الخبرة', 'المهنية'],
    jobs: [
      { when: 'يوليوز 2026', role: 'متدرب، عرض البيانات', at: 'Maghreb Steel', points: ['إعادة تصميم لوحة المراقبة وصفحة الدخول لتطبيق مراقبة صناعية', 'العمل بـ ASP.NET MVC و Entity Framework على بيانات مصنع الصلب'] },
      { when: 'ماي إلى يونيو 2025', role: 'مطور ويب متدرب', at: 'Yes to the Net', points: ['تطوير منصة لإدارة الوثائق والبيانات', 'العمل مع الفريق على الخلفية والواجهة و API'] },
    ],
    studies: [
      { when: 'منذ 2025', role: 'سلك المهندس، معلوميات وشبكات', at: 'المدرسة المغربية لعلوم المهندس' },
      { when: '2023 إلى 2025', role: 'تقني متخصص، التطوير الرقمي', at: 'ISTA NTIC Syba' },
      { when: '2023', role: 'بكالوريا علوم فيزيائية', at: 'Lycée Cady Ayad' },
    ],
    education: 'الدراسة',
    certs: ['الشهادات', 'والتكوينات'],
    certsText: 'اختر شهادة لرؤيتها بالحجم الكامل.',
    verify: 'تحقق على Coursera', close: 'إغلاق', prev: 'الشهادات السابقة', next: 'المزيد من الشهادات',
    faq: ['أسئلة', 'شائعة'],
    touch: ['لنتحدث عن', 'مشروعك'],
    touchText: 'صف مشروعك، وستفتح الرسالة في واتساب جاهزة للإرسال.',
    email: 'البريد الإلكتروني', phone: 'واتساب والهاتف', location: 'الموقع', city: 'مراكش، المغرب',
    name: 'اسمك', message: 'رسالتك', send: 'إرسال على واتساب', sendMail: 'إرسال بالبريد',
    note: (n, m) => `السلام عليكم زكرياء${n ? `، أنا ${n}` : ''}. ${m || 'رأيت أعمالك وأريد التحدث عن مشروع.'}`,
  },
}
