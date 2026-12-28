import type { Lang } from './content'

export const trades = ['cars', 'riad', 'food', 'clinic', 'shop'] as const
export type Trade = (typeof trades)[number]

interface TradeText { label: string; line: string; items: [string, string, string]; act: string }

interface BuilderText {
  title: string
  text: string
  name: string
  trade: string
  plan: string
  colour: string
  colours: string[]
  sample: string
  trades: Record<Trade, TradeText>
  find: string
  chat: string
  received: (item: string) => string
  board: string
  fresh: string
  confirmed: string
  confirm: string
  hint: string[]
  send: string
  mail: string
  phone: string
  message: (name: string, trade: string, plan: string) => string
  end: string
}

export const builder: Record<Lang, BuilderText> = {
  fr: {
    title: 'Voyez votre site maintenant',
    text: 'Tapez le nom de votre entreprise. Le téléphone se met à jour.',
    name: 'Nom de votre entreprise',
    trade: 'Votre activité',
    plan: 'Votre formule',
    colour: 'Votre couleur',
    colours: ['Émeraude', 'Ocre', 'Framboise', 'Bleu'],
    sample: 'Votre nom',
    trades: {
      cars: { label: 'Location de voitures', line: 'Votre voiture vous attend à l’aéroport', items: ['Citadine', 'SUV', 'Berline'], act: 'Réserver' },
      riad: { label: 'Hôtel ou riad', line: 'Une nuit au calme, au cœur de la médina', items: ['Chambre double', 'Suite', 'Riad entier'], act: 'Réserver' },
      food: { label: 'Restaurant ou café', line: 'Votre table est prête', items: ['Table pour 2', 'Table pour 4', 'Grande table'], act: 'Réserver' },
      clinic: { label: 'Cabinet médical', line: 'Prenez rendez-vous sans attendre', items: ['Consultation', 'Contrôle', 'Urgence'], act: 'Choisir' },
      shop: { label: 'Boutique', line: 'Nos pièces, livrées chez vous', items: ['Nouveautés', 'Coup de cœur', 'Coffret cadeau'], act: 'Commander' },
    },
    find: 'Nous trouver',
    chat: 'Nous écrire',
    received: (i) => `Nouvelle demande : ${i}`,
    board: 'Vos demandes',
    fresh: 'Nouvelle',
    confirmed: 'Confirmée',
    confirm: 'Confirmer',
    hint: ['Une page claire, avec votre adresse et WhatsApp.', 'Touchez un bouton du téléphone : la demande arrive sur votre WhatsApp.', 'Touchez un bouton du téléphone, puis confirmez la demande dans votre espace.'],
    send: 'Demander ce site sur WhatsApp',
    mail: 'Ou par e-mail',
    phone: 'Aperçu de votre site',
    message: (n, t, p) => `Bonjour Zakaria, j’ai essayé votre aperçu${n ? ` pour ${n}` : ''}. Activité : ${t.toLowerCase()}. Formule : ${p.toLowerCase()}. On peut en parler ?`,
    end: 'On construit le vôtre ?',
  },
  en: {
    title: 'See your website now',
    text: 'Type your business name and watch the phone change.',
    name: 'Your business name',
    trade: 'What you do',
    plan: 'Your plan',
    colour: 'Your colour',
    colours: ['Emerald', 'Ochre', 'Raspberry', 'Blue'],
    sample: 'Your name',
    trades: {
      cars: { label: 'Car rental', line: 'Your car is waiting at the airport', items: ['City car', 'SUV', 'Saloon'], act: 'Book' },
      riad: { label: 'Hotel or riad', line: 'A quiet night in the heart of the medina', items: ['Double room', 'Suite', 'Whole riad'], act: 'Book' },
      food: { label: 'Restaurant or café', line: 'Your table is ready', items: ['Table for 2', 'Table for 4', 'Large table'], act: 'Book' },
      clinic: { label: 'Medical practice', line: 'Book an appointment without the wait', items: ['Consultation', 'Check-up', 'Urgent visit'], act: 'Choose' },
      shop: { label: 'Shop', line: 'Our pieces, delivered to your door', items: ['New in', 'Favourites', 'Gift box'], act: 'Order' },
    },
    find: 'Find us',
    chat: 'Message us',
    received: (i) => `New request: ${i}`,
    board: 'Your requests',
    fresh: 'New',
    confirmed: 'Confirmed',
    confirm: 'Confirm',
    hint: ['One clear page, with your address and WhatsApp.', 'Tap a button on the phone: the request lands in your WhatsApp.', 'Tap a button on the phone, then confirm the request in your dashboard.'],
    send: 'Ask for this site on WhatsApp',
    mail: 'Or by email',
    phone: 'Preview of your website',
    message: (n, t, p) => `Hello Zakaria, I tried your preview${n ? ` for ${n}` : ''}. Business: ${t.toLowerCase()}. Plan: ${p.toLowerCase()}. Can we talk?`,
    end: 'Shall we build yours?',
  },
  ar: {
    title: 'شاهد موقعك الآن',
    text: 'اكتب اسم نشاطك وشاهد الهاتف يتغير.',
    name: 'اسم نشاطك التجاري',
    trade: 'مجال عملك',
    plan: 'الباقة',
    colour: 'اللون',
    colours: ['زمردي', 'أصفر ترابي', 'توتي', 'أزرق'],
    sample: 'اسم نشاطك',
    trades: {
      cars: { label: 'كراء السيارات', line: 'سيارتك تنتظرك في المطار', items: ['سيارة اقتصادية', 'دفع رباعي', 'سيدان'], act: 'احجز' },
      riad: { label: 'فندق أو رياض', line: 'ليلة هادئة في قلب المدينة القديمة', items: ['غرفة مزدوجة', 'جناح', 'الرياض كاملا'], act: 'احجز' },
      food: { label: 'مطعم أو مقهى', line: 'طاولتك جاهزة', items: ['طاولة لشخصين', 'طاولة لأربعة', 'طاولة كبيرة'], act: 'احجز' },
      clinic: { label: 'عيادة طبية', line: 'احجز موعدك دون انتظار', items: ['استشارة', 'مراقبة', 'حالة مستعجلة'], act: 'اختر' },
      shop: { label: 'متجر', line: 'منتجاتنا تصلك إلى باب بيتك', items: ['الجديد', 'الأكثر طلبا', 'علبة هدية'], act: 'اطلب' },
    },
    find: 'موقعنا',
    chat: 'راسلنا',
    received: (i) => `طلب جديد: ${i}`,
    board: 'طلباتك',
    fresh: 'جديد',
    confirmed: 'مؤكد',
    confirm: 'تأكيد',
    hint: ['صفحة واحدة واضحة، فيها عنوانك وواتساب.', 'اضغط زرا في الهاتف: يصلك الطلب على واتساب.', 'اضغط زرا في الهاتف، ثم أكد الطلب من لوحة التحكم.'],
    send: 'اطلب هذا الموقع على واتساب',
    mail: 'أو عبر البريد الإلكتروني',
    phone: 'معاينة موقعك',
    message: (n, t, p) => `السلام عليكم زكرياء، جربت معاينة الموقع${n ? ` باسم ${n}` : ''}. النشاط: ${t}. الباقة: ${p}. هل يمكننا التحدث؟`,
    end: 'هل نبني موقعك؟',
  },
}
