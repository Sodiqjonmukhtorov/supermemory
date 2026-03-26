export interface Technique {
  id: string;
  title: string;
  person?: string;
  description: string;
  example?: string;
  rule?: string;
  icon: string;
  category: 'person' | 'general';
}

export const TECHNIQUES: Technique[] = [
  // ... existing techniques
  {
    id: 'association',
    title: 'Assotsiatsiya (Bog‘lash usuli)',
    person: 'Albert Einstein',
    description: 'Ma’lumotni boshqa narsaga bog‘laysan. Miyang rasmlar orqali tezroq eslab qoladi.',
    example: '"Apple" so‘zini o‘rganayapsan → olma tasavvur qil → telefon → iPhone',
    rule: 'Qanchalik kulgili va g‘alati bo‘lsa — shunkalik yaxshi esda qoladi',
    icon: 'Brain',
    category: 'person'
  },
  {
    id: 'memory-palace',
    title: 'Memory Palace (Xotira saroyi)',
    person: 'Sherlock Holmes',
    description: 'O‘zing biladigan joyni tasavvur qil (uy, maktab, ko‘cha) va har bir xonaga ma’lumot joylashtir.',
    example: 'Kirish eshigi → ingliz so‘zlar, Oshxona → formulalar, Yotoqxona → tarix',
    rule: 'Keyin shu joyni miyangda “aylanib chiqasan” → hammasi esingga tushadi',
    icon: 'Castle',
    category: 'person'
  },
  {
    id: 'spaced-repetition',
    title: 'Spaced Repetition (Takrorlash tizimi)',
    description: 'Buni zamonaviy ilm ham tasdiqlagan. Har safar unutishga yaqin bo‘lganda qayta o‘rganasan.',
    rule: 'Takrorlash vaqti: 1-kun, 3-kun, 7-kun, 15-kun.',
    icon: 'Repeat',
    category: 'general'
  },
  {
    id: 'feynman',
    title: 'Feynman usuli (Tushuntirish orqali o‘rganish)',
    person: 'Richard Feynman',
    description: 'Mavzuni o‘rgan va uni boshqaga tushuntirganday oddiy qilib yoz. Qayerda to‘xtasang — demak o‘sha joyni bilmaysan.',
    rule: 'Eng kuchli usullardan biri!',
    icon: 'PenTool',
    category: 'person'
  },
  {
    id: 'focus',
    title: 'Fokus (Deep Work)',
    person: 'Nikola Tesla',
    description: 'Nikola Tesla juda kuchli fokus qilgan. Hech narsa chalg‘itmasin.',
    rule: 'Telefonni o‘chir, 25-50 minut faqat bitta ish qil.',
    icon: 'Target',
    category: 'person'
  },
  {
    id: 'sleep',
    title: 'Uyqu va sog‘liq',
    description: 'Bu eng underrated (kam baholanadigan) narsa. Uyqu = xotirani saqlash (memory save).',
    rule: 'Buyuk olimlar 6–8 soat uxlagan va miyani dam oldirgan.',
    icon: 'Moon',
    category: 'general'
  }
];

export const TRAINING_PLAN = [
  { day: 1, title: 'Boshlanish', tasks: ['20 ta ingliz so‘z yodla', 'Assotsiatsiya ishlat (rasm qo‘sh)', '10 minut diqqat mashqi'] },
  { day: 2, title: 'Davomiylik', tasks: ['Kechagi 20 so‘zni takrorla', 'Yangi 20 ta qo‘sh', '1 ta kichik hikoya tuz'] },
  { day: 3, title: 'Tezlik', tasks: ['40 ta so‘zni tez qaytar', 'Memory Palace boshlagin', '15 minut fokus mashqi'] },
  { day: 4, title: 'Tushuntirish', tasks: ['20 yangi so‘z', 'Feynman usulida tushuntir', '1 ta mini esse yoz'] },
  { day: 5, title: 'Deep Focus', tasks: ['60 ta so‘zni qaytar', '25 minut deep focus', '10 ta gap tuz'] },
  { day: 6, title: 'Joylashtirish', tasks: ['20 yangi so‘z', 'Memory Palace ichiga joyla', 'Ovoz chiqarib takrorla'] },
  { day: 7, title: 'BOOST DAY 🚀', tasks: ['100+ so‘zni qaytar', 'Test qil o‘zingni', 'Eng qiyinlarini qayta o‘rgan'] }
];

export const VOCAB_SYSTEM = [
  { step: 1, title: 'Bo‘lib o‘rgan', desc: 'Har kuni 20–30 ta. 10 kunda = 200+ so‘z.' },
  { step: 2, title: 'Assotsiatsiya', desc: 'Miyaga rasm = tez eslab qoladi. Misol: "Fast" -> Ferrari.' },
  { step: 3, title: 'Spaced Repetition', desc: 'Qaytar: 1-kun, 3-kun, 7-kun.' },
  { step: 4, title: 'Gap tuzish', desc: 'Har so‘z bilan 1 gap yoz. Misol: "I drive a fast car".' },
  { step: 5, title: '3X usul', desc: 'Ko‘r 👀, Ayt 🗣️, Yoz ✍️. Shu = super xotira.' }
];

export const IQ_EXERCISES = [
  { id: 1, title: 'Diqqat (Eng muhim)', desc: '10–15 minut bitta nuqtaga qarab o‘tir. Miyani "reset" qiladi.', icon: 'Eye' },
  { id: 2, title: 'Pomodoro texnika', desc: '25 minut ishlash, 5 minut dam.', icon: 'Timer' },
  { id: 3, title: 'Miya mashqlari', desc: 'Har kuni Sudoku, Shaxmat, Mental math.', icon: 'Puzzle' },
  { id: 4, title: 'Jismoniy harakat', desc: '10–20 minut yugurish yoki yurish. Miyaga kislorod beradi.', icon: 'Activity' },
  { id: 5, title: 'Uyqu', desc: '6–8 soat. Telefon bilan uxlamagin.', icon: 'Moon' }
];

export const FINAL_FORMULA = {
  title: 'FINAL SECRET (ENG KUCHLI FORMULA)',
  formula: 'Xotira + Fokus + Takrorlash',
  result: '1 oyda: Inglizcha gapirasan, Tez o‘ylaysan, Esing kuchayadi.'
};

export const BONUS = {
  title: 'SUPER USUL',
  description: '3 ta usulni birlashtir: Assotsiatsiya + Memory Palace + Takrorlash.',
  rule: 'Bu kombinatsiya seni oddiy odamdan 3x tez o‘rganadigan qiladi.'
};

export const CHALLENGE = {
  title: 'Kichik challenge',
  words: ['Book', 'Apple', 'Car', 'Teacher', 'Sun'],
  instruction: 'Ularni bitta kulgili hikoyaga aylantir (kitobdan olma chiqdi, mashina ustida quyosh yuribdi va hokazo).',
  rule: '1 marta qilasan → hammasi yodingda qoladi'
};
