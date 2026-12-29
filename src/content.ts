export type Lang = 'fr' | 'en' | 'ar'

export const PHONE = '212605689787'
export const EMAIL = 'oualizakaria5@gmail.com'
export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`

export const certificates: { name: string; by: string; img: string; href?: string }[] = [
  { name: "Software Design and Project Management", by: "HKUST, Coursera", img: 'design', href: 'https://coursera.org/verify/65ZIW5WNQNYD' },
  { name: "Using Python to Access Web Data", by: "University of Michigan, Coursera", img: 'pyweb', href: 'https://coursera.org/verify/6UG7M2RTQS8M' },
  { name: "Interactivity with JavaScript", by: "University of Michigan, Coursera", img: 'js', href: 'https://coursera.org/verify/QRAQORSXQB70' },
  { name: "The Unix Workbench", by: "Johns Hopkins University, Coursera", img: 'unix', href: 'https://coursera.org/verify/5RMFGI65UWRP' },
  { name: "Programmation orientée objet en C++", by: "EPFL, Coursera", img: 'cpp', href: 'https://coursera.org/verify/0NJAKLZXSSMY' },
  { name: "HTML and CSS in depth", by: "Meta", img: 'htmlcss' },
  { name: "Introduction to Web Development", by: "IBM", img: 'webdev' },
  { name: "Python Essentials 1", by: "Cisco", img: 'pyess' },
  { name: "JavaScript Essentials 1", by: "Cisco", img: 'jsess' },
  { name: "SQL for Data Science", by: "Great Learning", img: 'sql' },
]

export interface Project {
  title: string
  kind: string
  text: string
  points: string[]
}

interface Content {
  title: string
  skip: string
  nav: { work: string; prices: string; about: string }
  hero: { title: string; text: string; whatsapp: string; work: string; alt: string }
  hello: string
  work: { title: string; visit: string; code: string; shot: string }
  projects: Record<'rental' | 'trip' | 'quad' | 'martisana' | 'ibk' | 'terraya' | 'clinic', Project>
  more: { title: string; items: { name: string; text: string; href: string }[] }
  prices: {
    title: string
    text: string
    from: string
    currency: string
    plans: { name: string; price: string; from?: boolean; text: string }[]
    care: string
  }
  steps: { title: string; items: { name: string; text: string }[] }
  about: { title: string; text: string[]; jobs: { when: string; what: string }[]; certs: string; cv: string }
  faq: { title: string; items: { q: string; a: string }[] }
}

const links = {
  money: 'https://github.com/zakariaouali/Budget',
  yesged: 'https://zakariaouali.github.io/YesGed-Page/',
  nutri: 'https://github.com/zakariaouali/NutriDoc',
}

export const content: Record<Lang, Content> = {
  fr: {
    title: 'Zakaria Ait Ahmad Ouali, développeur web à Marrakech',
    skip: 'Aller au contenu',
    nav: { work: 'Projets', prices: 'Tarifs', about: 'À propos' },
    hero: {
      title: 'Un site qui prend vos réservations.',
      text: 'Je suis Zakaria, développeur web à Marrakech. Je crée des sites pour les entreprises, en français, en arabe et en anglais.',
      whatsapp: 'Écrire sur WhatsApp',
      work: 'Voir mes projets',
      alt: 'Portrait de Zakaria Ait Ahmad Ouali',
    },
    hello: 'Bonjour Zakaria, j’ai vu votre portfolio et j’aimerais parler d’un site web.',
    work: { title: 'Des sites déjà réalisés', visit: 'Visiter le site', code: 'Voir le code', shot: 'Capture d’écran de' },
    projects: {
      rental: {
        title: 'Location de voitures',
        kind: 'Démo à essayer, pour les agences',
        text: 'Le client choisit sa voiture et ses dates, puis envoie sa demande sur WhatsApp. L’agence confirme d’un geste depuis son espace.',
        points: ['Filtres par prix, marque et équipement', 'Planning, voitures et photos gérés par l’agence', 'Photos avant et après, comparées au retour'],
      },
      trip: {
        title: 'Excursions',
        kind: 'Démo à essayer, pour les agences d’excursions',
        text: 'Le client compose sa journée, du ballon au lever du soleil au dîner sous les étoiles, puis envoie une seule demande sur WhatsApp. L’agence suit les places de chaque départ.',
        points: [],
      },
      quad: {
        title: 'Quad et buggy',
        kind: 'Démo à essayer, pour les loueurs de quads',
        text: 'Le client choisit sa sortie, son heure et son groupe. Le site compte les machines libres et bloque les départs complets.',
        points: [],
      },
      martisana: {
        title: 'Martisana',
        kind: 'Place de marché pour artisans marocains',
        text: 'Les artisans ouvrent leur boutique, publient leurs pièces et reçoivent des commandes. Les clients achètent avec paiement à la livraison.',
        points: ['Trois langues, avec l’arabe de droite à gauche', 'Espaces client, vendeur et administrateur', 'Suivi des commandes, avis et messagerie'],
      },
      ibk: {
        title: 'IBK Bakery',
        kind: 'Pâtisserie à Navàs, Barcelone',
        text: 'Un site qui présente les gâteaux de la maison, avec un panier et une demande de gâteau personnalisé.',
        points: ['Espagnol et anglais', 'Panier et gâteaux sur mesure', 'Adresse, horaires et carte'],
      },
      terraya: {
        title: 'Terraya',
        kind: 'Immobilier de luxe à Marrakech',
        text: 'Un site de villas et de riads, avec recherche, favoris et demandes de visite. Dans la démo, vous essayez aussi le côté agence.',
        points: ['Filtres et comparaison de biens', 'Gestion des biens et des demandes', 'Contact WhatsApp'],
      },
      clinic: {
        title: 'Cabinet Dr. Douggouj',
        kind: 'Site médical et prise de rendez-vous',
        text: 'Les patients découvrent les services et demandent un rendez-vous. Le cabinet gère tout depuis un tableau de bord.',
        points: ['Demande de rendez-vous en ligne', 'Notifications automatiques par e-mail', 'Gestion des patients et des statuts'],
      },
    },
    more: {
      title: 'Autres projets',
      items: [
        { name: 'YesGED', text: 'Archivage de documents, réalisé en stage', href: links.yesged },
        { name: 'Money Mate', text: 'Gestion de budget personnel', href: links.money },
        { name: 'NutriDoc', text: 'Suivi nutritionnel avec assistant IA', href: links.nutri },
      ],
    },
    prices: {
      title: 'Des prix clairs dès le départ',
      text: 'Vous recevez un devis fixe avant de payer quoi que ce soit.',
      from: 'à partir de',
      currency: 'DH',
      plans: [
        { name: 'Page unique', price: '2 500', text: 'Votre activité, vos photos, votre adresse et un bouton WhatsApp sur une seule page.' },
        { name: 'Site avec réservation WhatsApp', price: '4 500', text: 'Plusieurs pages en trois langues. Le client choisit, et sa demande arrive sur votre WhatsApp.' },
        { name: 'Site avec espace de gestion', price: '8 000', from: true, text: 'Réservations ou commandes en ligne, avec un tableau de bord pour tout gérer vous-même.' },
      ],
      care: 'Hébergement, mises à jour et petites modifications : 300 DH par mois, en option.',
    },
    steps: {
      title: 'Comment ça se passe',
      items: [
        { name: 'On discute', text: 'Vous m’expliquez votre activité. C’est gratuit.' },
        { name: 'Vous validez le devis', text: 'Prix et délai sont écrits. Vous versez 50 % pour démarrer.' },
        { name: 'Vous suivez le travail', text: 'Je vous envoie un lien pour voir le site avancer et donner votre avis.' },
        { name: 'On met en ligne', text: 'Vous versez le reste, le site est publié et il est à vous.' },
      ],
    },
    about: {
      title: 'Qui je suis',
      text: [
        'Je suis élève ingénieur en informatique et réseaux à l’EMSI, à Marrakech, et diplômé en développement digital. Je conçois, je développe et je mets en ligne moi-même.',
        'Je travaille surtout avec Laravel, React et Next.js.',
      ],
      jobs: [
        { when: 'Été 2026', what: 'Stage chez Maghreb Steel : refonte d’un tableau de bord industriel' },
        { when: 'Printemps 2025', what: 'Stage chez Yes to the Net : plateforme de gestion de documents' },
      ],
      certs: 'Voir mes 10 certificats',
      cv: 'Télécharger mon CV',
    },
    faq: {
      title: 'Questions fréquentes',
      items: [
        { q: 'Le site m’appartient-il ?', a: 'Oui. Une fois le solde payé, le site, le code et le nom de domaine sont à vous.' },
        { q: 'Que dois-je préparer ?', a: 'Votre logo, quelques photos et vos informations de contact. Si vous n’avez pas tout, on avance avec ce que vous avez.' },
        { q: 'Mes clients pourront-ils réserver par WhatsApp ?', a: 'Oui. Le site prépare le message avec les choix du client, et vous le recevez directement.' },
        { q: 'Travaillez-vous hors de Marrakech ?', a: 'Oui, partout au Maroc et à l’étranger, par téléphone et en visio.' },
      ],
    },
  },
  en: {
    title: 'Zakaria Ait Ahmad Ouali, web developer in Marrakech',
    skip: 'Skip to content',
    nav: { work: 'Work', prices: 'Prices', about: 'About' },
    hero: {
      title: 'A website that takes your bookings.',
      text: 'I’m Zakaria, a web developer in Marrakech. I build websites for businesses in French, Arabic and English.',
      whatsapp: 'Message me on WhatsApp',
      work: 'See my work',
      alt: 'Portrait of Zakaria Ait Ahmad Ouali',
    },
    hello: 'Hello Zakaria, I saw your portfolio and I’d like to talk about a website.',
    work: { title: 'Sites I’ve built', visit: 'Visit the site', code: 'See the code', shot: 'Screenshot of' },
    projects: {
      rental: {
        title: 'Car rental',
        kind: 'A demo to try, made for rental agencies',
        text: 'Clients pick a car and dates, then send the request on WhatsApp. The agency confirms with one tap from its own area.',
        points: ['Filters by price, make and equipment', 'Schedule, cars and photos run by the agency', 'Pickup and return photos, compared side by side'],
      },
      trip: {
        title: 'Excursions',
        kind: 'A demo to try, made for tour agencies',
        text: 'Clients build their own day, from a sunrise balloon to dinner under the stars, then send one request on WhatsApp. The agency tracks the places left on every departure.',
        points: [],
      },
      quad: {
        title: 'Quad and buggy',
        kind: 'A demo to try, made for quad operators',
        text: 'Clients pick a ride, a time and their group. The site counts the free machines and closes full departures.',
        points: [],
      },
      martisana: {
        title: 'Martisana',
        kind: 'Marketplace for Moroccan artisans',
        text: 'Artisans open a store, list their pieces and receive orders. Customers buy with cash on delivery.',
        points: ['Three languages, with right-to-left Arabic', 'Customer, seller and admin areas', 'Order tracking, reviews and messaging'],
      },
      ibk: {
        title: 'IBK Bakery',
        kind: 'Bakery in Navàs, Barcelona',
        text: 'A site that shows the bakery’s cakes, with a cart and custom cake requests.',
        points: ['Spanish and English', 'Cart and made-to-order cakes', 'Address, opening hours and map'],
      },
      terraya: {
        title: 'Terraya',
        kind: 'Luxury real estate in Marrakech',
        text: 'A site for villas and riads, with search, favourites and viewing requests. In the demo you can try the agency side too.',
        points: ['Filters and property comparison', 'Property and enquiry management', 'WhatsApp contact'],
      },
      clinic: {
        title: 'Dr. Douggouj’s practice',
        kind: 'Medical site and appointments',
        text: 'Patients read about the services and request an appointment. The practice manages everything from a dashboard.',
        points: ['Online appointment requests', 'Automatic email notifications', 'Patient and status management'],
      },
    },
    more: {
      title: 'More projects',
      items: [
        { name: 'YesGED', text: 'Document archiving, built during an internship', href: links.yesged },
        { name: 'Money Mate', text: 'Personal budget management', href: links.money },
        { name: 'NutriDoc', text: 'Nutrition tracking with an AI assistant', href: links.nutri },
      ],
    },
    prices: {
      title: 'Clear prices from the start',
      text: 'You get a fixed quote before you pay anything.',
      from: 'from',
      currency: 'MAD',
      plans: [
        { name: 'One page', price: '2,500', text: 'Your business, photos, address and a WhatsApp button on a single page.' },
        { name: 'Site with WhatsApp booking', price: '4,500', text: 'Several pages in three languages. Customers choose, and the request lands in your WhatsApp.' },
        { name: 'Site you manage yourself', price: '8,000', from: true, text: 'Online bookings or orders, with a dashboard where you control everything.' },
      ],
      care: 'Hosting, updates and small changes: 300 MAD per month, optional.',
    },
    steps: {
      title: 'How it works',
      items: [
        { name: 'We talk', text: 'You tell me about your business. It’s free.' },
        { name: 'You approve the quote', text: 'Price and timing are in writing. You pay 50% to start.' },
        { name: 'You follow the work', text: 'I send a link so you can watch the site progress and give feedback.' },
        { name: 'We go live', text: 'You pay the rest, the site is published, and it’s yours.' },
      ],
    },
    about: {
      title: 'About me',
      text: [
        'I’m an engineering student in computer science and networks at EMSI in Marrakech, with a diploma in digital development. I design, build and launch sites myself.',
        'I mostly work with Laravel, React and Next.js.',
      ],
      jobs: [
        { when: 'Summer 2026', what: 'Internship at Maghreb Steel: redesigned an industrial dashboard' },
        { when: 'Spring 2025', what: 'Internship at Yes to the Net: document management platform' },
      ],
      certs: 'See my 10 certificates',
      cv: 'Download my CV (French)',
    },
    faq: {
      title: 'Common questions',
      items: [
        { q: 'Do I own the site?', a: 'Yes. Once the balance is paid, the site, the code and the domain name are yours.' },
        { q: 'What do I need to prepare?', a: 'Your logo, a few photos and your contact details. If something is missing, we start with what you have.' },
        { q: 'Can customers book through WhatsApp?', a: 'Yes. The site writes the message with the customer’s choices, and you receive it directly.' },
        { q: 'Do you work outside Marrakech?', a: 'Yes, across Morocco and abroad, by phone and video call.' },
      ],
    },
  },
  ar: {
    title: 'زكرياء آيت أحمد والي، مطور مواقع في مراكش',
    skip: 'انتقل إلى المحتوى',
    nav: { work: 'أعمالي', prices: 'الأسعار', about: 'من أنا' },
    hero: {
      title: 'موقع يستقبل حجوزاتك.',
      text: 'أنا زكرياء، مطور مواقع في مراكش. أنشئ مواقع للشركات بالعربية والفرنسية والإنجليزية.',
      whatsapp: 'راسلني على واتساب',
      work: 'شاهد أعمالي',
      alt: 'صورة زكرياء آيت أحمد والي',
    },
    hello: 'السلام عليكم زكرياء، رأيت أعمالك وأريد التحدث عن موقع إلكتروني.',
    work: { title: 'مواقع أنجزتها', visit: 'زيارة الموقع', code: 'عرض الكود', shot: 'لقطة شاشة من' },
    projects: {
      rental: {
        title: 'كراء السيارات',
        kind: 'عرض تجريبي لوكالات الكراء',
        text: 'يختار الزبون السيارة والتواريخ ثم يرسل طلبه على واتساب، وتؤكد الوكالة بلمسة واحدة من فضائها.',
        points: ['تصفية حسب السعر والعلامة والتجهيزات', 'جدول وسيارات وصور تديرها الوكالة', 'مقارنة صور الاستلام والإرجاع'],
      },
      trip: {
        title: 'الرحلات',
        kind: 'عرض تجريبي لوكالات الرحلات',
        text: 'يركب الزبون يومه بنفسه، من المنطاد عند الشروق إلى العشاء تحت النجوم، ثم يرسل طلبا واحدا على واتساب. وتتابع الوكالة الأماكن المتبقية في كل انطلاقة.',
        points: [],
      },
      quad: {
        title: 'الكواد والباغي',
        kind: 'عرض تجريبي لوكالات الكواد',
        text: 'يختار الزبون الجولة والساعة وعدد الأشخاص، ويحسب الموقع الآليات المتاحة ويغلق الانطلاقات الممتلئة.',
        points: [],
      },
      martisana: {
        title: 'Martisana',
        kind: 'سوق إلكتروني للحرفيين المغاربة',
        text: 'يفتح الحرفي متجره ويعرض منتجاته ويستقبل الطلبات، ويشتري الزبون بالدفع عند الاستلام.',
        points: ['ثلاث لغات منها العربية', 'فضاء للزبون وللبائع وللإدارة', 'تتبع الطلبات والتقييمات والرسائل'],
      },
      ibk: {
        title: 'IBK Bakery',
        kind: 'مخبزة حلويات في نافاس، برشلونة',
        text: 'موقع يعرض حلويات المخبزة، مع سلة مشتريات وطلب كعكة حسب الرغبة.',
        points: ['الإسبانية والإنجليزية', 'سلة وكعك حسب الطلب', 'العنوان وأوقات العمل والخريطة'],
      },
      terraya: {
        title: 'Terraya',
        kind: 'عقارات فاخرة في مراكش',
        text: 'موقع للفيلات والرياضات، مع البحث والمفضلة وطلبات الزيارة. في النسخة التجريبية يمكنك أيضا تجربة جهة الوكالة.',
        points: ['تصفية العقارات ومقارنتها', 'إدارة العقارات والطلبات', 'التواصل عبر واتساب'],
      },
      clinic: {
        title: 'عيادة Dr. Douggouj',
        kind: 'موقع طبي وحجز المواعيد',
        text: 'يتعرف المرضى على الخدمات ويطلبون موعدا، وتدير العيادة كل شيء من لوحة تحكم.',
        points: ['طلب المواعيد عبر الإنترنت', 'إشعارات تلقائية بالبريد الإلكتروني', 'إدارة المرضى وحالة المواعيد'],
      },
    },
    more: {
      title: 'مشاريع أخرى',
      items: [
        { name: 'YesGED', text: 'أرشفة الوثائق، أُنجز خلال تدريب', href: links.yesged },
        { name: 'Money Mate', text: 'إدارة الميزانية الشخصية', href: links.money },
        { name: 'NutriDoc', text: 'متابعة التغذية مع مساعد ذكي', href: links.nutri },
      ],
    },
    prices: {
      title: 'أسعار واضحة من البداية',
      text: 'تتوصل بعرض سعر ثابت قبل أن تدفع أي شيء.',
      from: 'ابتداء من',
      currency: 'درهم',
      plans: [
        { name: 'صفحة واحدة', price: '2500', text: 'نشاطك وصورك وعنوانك وزر واتساب في صفحة واحدة.' },
        { name: 'موقع مع الحجز عبر واتساب', price: '4500', text: 'عدة صفحات بثلاث لغات. يختار الزبون ويصلك طلبه على واتساب.' },
        { name: 'موقع تديره بنفسك', price: '8000', from: true, text: 'حجوزات أو طلبات عبر الإنترنت، مع لوحة تحكم تدير منها كل شيء.' },
      ],
      care: 'الاستضافة والتحديثات والتعديلات الصغيرة: 300 درهم في الشهر، اختياري.',
    },
    steps: {
      title: 'كيف نعمل',
      items: [
        { name: 'نتحدث', text: 'تشرح لي نشاطك. هذا مجاني.' },
        { name: 'توافق على العرض', text: 'السعر والمدة مكتوبان. تدفع 50% للبدء.' },
        { name: 'تتابع العمل', text: 'أرسل لك رابطا لترى تقدم الموقع وتعطي رأيك.' },
        { name: 'ننشر الموقع', text: 'تدفع الباقي، ويُنشر الموقع ويصبح ملكك.' },
      ],
    },
    about: {
      title: 'من أنا',
      text: [
        'طالب مهندس في المعلوميات والشبكات بمدرسة EMSI في مراكش، وحاصل على دبلوم في التطوير الرقمي. أصمم المواقع وأطورها وأنشرها بنفسي.',
        'أعمل أساسا بـ Laravel و React و Next.js.',
      ],
      jobs: [
        { when: 'صيف 2026', what: 'تدريب في Maghreb Steel: إعادة تصميم لوحة مراقبة صناعية' },
        { when: 'ربيع 2025', what: 'تدريب في Yes to the Net: منصة لإدارة الوثائق' },
      ],
      certs: 'عرض شهاداتي العشر',
      cv: 'تحميل السيرة الذاتية (بالفرنسية)',
    },
    faq: {
      title: 'أسئلة شائعة',
      items: [
        { q: 'هل الموقع ملك لي؟', a: 'نعم. بعد دفع الباقي، يصبح الموقع والكود واسم النطاق ملكا لك.' },
        { q: 'ماذا يجب أن أحضر؟', a: 'الشعار وبعض الصور ومعلومات الاتصال. إن كان شيء ناقصا نبدأ بما لديك.' },
        { q: 'هل يمكن للزبائن الحجز عبر واتساب؟', a: 'نعم. يكتب الموقع الرسالة باختيارات الزبون، وتصلك مباشرة.' },
        { q: 'هل تعمل خارج مراكش؟', a: 'نعم، في كل المغرب وخارجه، عبر الهاتف ومكالمات الفيديو.' },
      ],
    },
  },
}
