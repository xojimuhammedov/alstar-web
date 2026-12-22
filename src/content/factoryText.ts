// Texts of the coating plant page (/boyoq-zavodi/). Uzbek: Otabek's briefs of 16 and 22 Dec 2026;
// Russian and English are translations of it. Data and limits: ./factory.ts.
//
// The order of `applications` follows `applicationIds`.
import type { Locale } from '../i18n';
import type { CategoryId, CoatingOption, Notice, RalColour } from './factory';

interface Item {
  title: string;
  text: string;
}

export interface FactoryText {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  kicker: string;
  title: string;
  intro: string;
  getQuote: string;
  chooseProduct: string;
  coil: string;
  /** Number formatting and units of the specification. */
  units: { comma: boolean; tonne: string; mm: string; micron: string; perMonth: string };

  about: { title: string; paragraphs: string[]; photoAlt: string; facts: { value: string; label: string }[] };
  product: {
    title: string;
    paragraphs: string[];
    featuresTitle: string;
    features: string[];
    views: { coil: string; side: string };
    sideAlt: string;
    inner: string;
  };
  acp: { title: string; paragraphs: string[]; layersAlt: string; layers: { name: string; note?: string }[]; highlight: string };
  applications: { title: string; intro: string; items: Item[] };
  customers: { title: string; text: string; listTitle: string; items: string[]; cta: string };
  coatings: {
    title: string;
    items: { title: string; subtitle: string; text: string; rows: [string, string][] }[];
    choose: string;
  };
  colours: {
    title: string;
    text: string;
    categoryLabel: string;
    categories: Record<CategoryId, string>;
    ralGroups: Record<RalColour['group'], string>;
    selected: string;
    onCoil: string;
    onFacade: string;
    inLife: string;
    inLifeAlt: string;
    note: string;
    customTitle: string;
    customText: string;
    customLabel: string;
    customPlaceholder: string;
    custom: string;
    configure: string;
  };
  /** Row 6 (inner diameter) is also the caption of the coil's side view. */
  specs: { title: string; head: [string, string]; rows: [string, string][]; note: string };
  configurator: {
    title: string;
    intro: string;
    fields: {
      use: string;
      alloy: string;
      thickness: string;
      width: string;
      coating: string;
      colour: string;
      gloss: string;
      film: string;
      antiScratch: string;
      tonnes: string;
    };
    coatingOptions: Record<CoatingOption, string>;
    coatingName: string;
    coatingNamePlaceholder: string;
    standard: string;
    yes: string;
    no: string;
    specTitle: string;
    copy: string;
    copied: string;
    copyFailed: string;
    individual: string;
    advice: string;
    notices: Record<Notice, string>;
  };
  why: { title: string; items: Item[] };
  process: { title: string; steps: Item[]; cta: string };
  faq: { title: string; items: { q: string; a: string }[] };
  order: {
    title: string;
    text: string;
    fields: {
      company: string;
      name: string;
      phone: string;
      email: string;
      place: string;
      activity: string;
      tonnes: string;
      thickness: string;
      width: string;
      coating: string;
      colour: string;
      extra: string;
    };
    choose: string;
    other: string;
    fromConfigurator: string;
    remove: string;
    submit: string;
    sending: string;
    successTitle: string;
    success: string;
    again: string;
    errors: { required: string; phone: string; email: string; tonnes: string; check: string; limit: string; failed: string };
    contactTitle: string;
  };
}

const uz: FactoryText = {
  metaTitle: 'Bo‘yalgan alyuminiy rulonlar ishlab chiqarish va ulgurji sotish | ALSTAR',
  metaDescription:
    'ALSTAR — individual rang, bo‘yoq, qoplama va teksturalar asosida alyuminiy rulonlar ishlab chiqarish va ulgurji sotish.',
  keywords:
    'alyuminiy folga sotib olish, alyuminiy folga ulgurji savdosi, bo‘yalgan alyuminiy rulon, alyuminiy rulon ishlab chiqarish, ACP panel uchun alyuminiy xomashyo, alyuminiy folga Toshkent',
  kicker: 'ALSTAR — alyuminiy rulonlarni bo‘yash zavodi',
  title: 'Bo‘yalgan alyuminiy rulonlar ishlab chiqarish va sotish',
  intro:
    'ACP panellar va boshqa sanoat mahsulotlari uchun bo‘yalgan alyuminiy rulonlar. Buyurtmachining individual rang, bo‘yoq, qoplama va texnik talablari asosida ishlab chiqarish hamda ulgurji yetkazib berish.',
  getQuote: 'Tijorat taklifini olish',
  chooseProduct: 'Mahsulotni tanlash',
  coil: 'Bo‘yalgan alyuminiy rulon',
  units: { comma: true, tonne: 'tonna', mm: 'mm', micron: 'mikron', perMonth: 'tonna/oy' },
  about: {
    title: 'Zavod haqida',
    paragraphs: [
      'ALSTAR — alyuminiy rulonlarni bo‘yash va turli dekorativ hamda himoya qoplamalarini qo‘llashga ixtisoslashgan ishlab chiqarish korxonasi.',
      'Biz o‘z mahsulotlarimiz bilan bir qatorda mahalliy va xorijiy sanoat korxonalari uchun ham bo‘yalgan alyuminiy rulonlarni ishlab chiqaramiz va ulgurji sotamiz.',
      'Ishlab chiqarish imkoniyatlarimiz standart rang va qoplamalar bilan cheklanmaydi. Har bir mahsulot buyurtmachining individual talablariga mos ravishda tayyorlanadi.',
    ],
    photoAlt: 'ALSTAR zavodi: ishlab chiqarish sexi va liniya',
    facts: [
      { value: '500 tonna', label: 'Oylik ishlab chiqarish quvvati' },
      { value: '1500 mm', label: 'Maksimal rulon kengligi' },
      { value: '0,10–0,60 mm', label: 'Alyuminiy qalinligi' },
      { value: '5 tonna', label: 'Maksimal rulon og‘irligi' },
    ],
  },
  product: {
    title: 'Bo‘yalgan alyuminiy folga nima?',
    paragraphs: [
      'Bo‘yalgan alyuminiy folga — dekorativ va himoya qoplamalari bilan ishlov berilgan yupqa alyuminiy material bo‘lib, turli sanoat mahsulotlarini ishlab chiqarishda xomashyo sifatida qo‘llaniladi.',
      'Mahsulot buyurtmachining talabiga mos rang, bo‘yoq, qoplama va tekstura asosida tayyorlanadi hamda rulon shaklida yetkazib beriladi.',
    ],
    featuresTitle: 'Mahsulotning asosiy xususiyatlari',
    features: [
      'Yengil vazn',
      'Korroziyaga chidamlilik',
      'Egish va shakl berish imkoniyati',
      'Individual rang va bo‘yoq tanlash',
      'Turli dekorativ va himoya qoplamalari',
      'Qoplamaga qarab tashqi muhitga chidamlilik',
      'Qayta ishlashga qulaylik',
    ],
    views: { coil: 'Rulon', side: 'Yon tomondan' },
    sideAlt: 'Alyuminiy rulonning yon ko‘rinishi: ichki diametri 405 yoki 505 mm',
    inner: 'Ichki diametr',
  },
  acp: {
    title: 'ACP panelning asosiy tarkibiy qismi',
    paragraphs: [
      'Alyuminiy kompozit panel ikkita alyuminiy qatlam va ularning orasida joylashgan maxsus o‘zak materialidan tashkil topadi.',
      'Tashqi alyuminiy qatlam panelning rangi, teksturasi, tashqi ko‘rinishi va himoya xususiyatlarini shakllantirishda muhim rol o‘ynaydi. Orqa alyuminiy qatlam esa panelning konstruktiv yaxlitligi va shakl barqarorligini ta’minlashga yordam beradi.',
      'Alyuminiy qatlamning sifati, qalinligi va qoplama turi tayyor ACP panelning xususiyatlariga bevosita ta’sir qiladi.',
      'ALSTAR boshqa ACP panel ishlab chiqaruvchi korxonalar uchun ham tashqi va orqa alyuminiy qatlam sifatida foydalaniladigan rulonlarni taklif etadi.',
    ],
    layersAlt: 'ACP panelning olti qatlami ajratib ko‘rsatilgan chizma, ikkita alyuminiy qatlam qizil bilan belgilangan',
    layers: [
      { name: 'Himoya plyonkasi' },
      { name: 'Dekorativ bo‘yoq qoplamasi' },
      { name: 'Alyuminiy qatlam', note: 'Tashqi' },
      { name: 'PE / FR-B1 / FR-A2 o‘zak' },
      { name: 'Alyuminiy qatlam', note: 'Orqa' },
      { name: 'Orqa himoya qoplamasi' },
    ],
    highlight: 'ALSTAR rulonidan',
  },
  applications: {
    title: 'Mahsulotimiz qayerlarda ishlatiladi?',
    intro: 'ALSTAR alyuminiy rulonlari nafaqat ACP panellar, balki turli sanoat mahsulotlarini ishlab chiqarishda ham xomashyo sifatida qo‘llaniladi. Rang, bo‘yoq va qoplama turi mahsulotning foydalanish sharoitiga mos ravishda tanlanadi.',
    items: [
      { title: 'ACP kompozit panellar', text: 'Kompozit panellarning tashqi va orqa alyuminiy qatlamlarini ishlab chiqarish.' },
      { title: 'Rollet va jalyuzilar', text: 'Deraza va eshiklar uchun himoya lamellari hamda metall profillar ishlab chiqarish.' },
      { title: 'Garaj darvozalari', text: 'Rulonli va seksiyali darvozalarning metall elementlarini tayyorlash.' },
      { title: 'Tom yopish materiallari', text: 'Metall tom qoplamalari va suv oqizish tizimlarini ishlab chiqarish.' },
      { title: 'Osma shift tizimlari', text: 'Dekorativ metall shiftlar va alyuminiy reykalar ishlab chiqarish.' },
      { title: 'Sendvich panellar', text: 'Tegishli texnik talablarga mos sendvich panellarning metall qoplamalarini ishlab chiqarish.' },
      { title: 'Fasad tizimlari', text: 'Alyuminiy kassetalar va dekorativ fasad elementlarini tayyorlash.' },
      { title: 'Reklama sanoati', text: 'Reklama konstruksiyalari, peshlavhalar va dekorativ metall elementlar.' },
      { title: 'Maishiy texnika', text: 'Maishiy texnikaning dekorativ metall qismlari va korpus elementlari.' },
      { title: 'Mebel sanoati', text: 'Mebel fasadlari va dekorativ metall qoplamalar.' },
    ],
  },
  customers: {
    title: 'Biz kimlar bilan hamkorlik qilamiz?',
    text: 'ALSTAR sanoat korxonalari, ishlab chiqaruvchilar, distribyutorlar va ulgurji xaridorlar uchun individual rang, bo‘yoq, qoplama va texnik parametrlar asosida alyuminiy rulonlarni ishlab chiqaradi va yetkazib beradi.',
    listTitle: 'Asosiy xaridorlar',
    items: [
      'ACP panel ishlab chiqaruvchi zavodlar',
      'Rollet va jalyuzi ishlab chiqaruvchilar',
      'Garaj darvozalari ishlab chiqaruvchilar',
      'Fasad materiallari ishlab chiqaruvchilar',
      'Qurilish materiallari zavodlari',
      'Metallni qayta ishlash korxonalari',
      'Mebel ishlab chiqaruvchi fabrikalar',
      'Reklama mahsulotlari ishlab chiqaruvchilar',
      'Alyuminiy xomashyo distribyutorlari',
      'Ulgurji savdo kompaniyalari',
    ],
    cta: 'Hamkorlikni boshlash',
  },
  coatings: {
    title: 'Rang va qoplamada keng imkoniyatlar',
    items: [
      {
        title: 'Ranglar',
        subtitle: 'Individual rang yechimlari',
        text: 'Buyurtmachining dizayn va ishlab chiqarish talablariga mos turli ranglarni tayyorlash imkoniyati.',
        rows: [
          ['Rang tizimi', 'RAL va individual ranglar'],
          ['Rang tanlash', 'Kod yoki namuna asosida'],
          ['Rang effektlari', 'Standart va maxsus'],
          ['Asosiy afzalligi', 'Katalog bilan cheklanmagan rang tanlovi'],
        ],
      },
      {
        title: 'Bo‘yoq va qoplamalar',
        subtitle: 'Individual texnik yechimlar',
        text: 'Mahsulotning qo‘llanish sohasi va foydalanish sharoitiga mos bo‘yoq hamda qoplamalar.',
        rows: [
          ['Qoplama turlari', 'PE, PVDF, FEVE va boshqalar'],
          ['Bo‘yoq turi', 'Buyurtma talabiga mos'],
          ['Qoplama qalinligi', 'Texnik talab asosida'],
          ['Asosiy afzalligi', 'Individual qoplama tanlash imkoniyati'],
        ],
      },
      {
        title: 'Tekstura va sirt effektlari',
        subtitle: 'Individual dekorativ yechimlar',
        text: 'Mahsulotning tashqi ko‘rinishi va dizayn talablariga mos dekorativ yuzalar.',
        rows: [
          ['Sirt ko‘rinishi', 'Mat va yaltiroq'],
          ['Dekorativ teksturalar', 'Yog‘och, marmar va boshqalar'],
          ['Maxsus effektlar', 'Metallik, ko‘zgu, sadafsimon'],
          ['Asosiy afzalligi', 'Individual sirt va tekstura tanlash'],
        ],
      },
    ],
    choose: 'Konfiguratorda tanlash',
  },
  colours: {
    title: 'Ishlab chiqarishingizga mos rang va tekstura',
    text: 'ALSTAR alyuminiy rulonlarni standart va individual ranglar, turli dekorativ teksturalar hamda maxsus sirt effektlari asosida bo‘yash imkoniyatini taklif etadi.\n\nKatalogda keltirilgan ranglar va teksturalar ishlab chiqarish imkoniyatlarimizning ayrim namunalari hisoblanadi. Individual buyurtmalar katalog bilan cheklanmaydi.',
    categoryLabel: 'Rang va tekstura turi',
    categories: {
      ral: 'RAL Classic',
      matte: 'Mat',
      glossy: 'Yaltiroq',
      metallic: 'Metallik',
      wood: 'Yog‘och',
      marble: 'Marmar',
      pearl: 'Sadafsimon',
      mirror: 'Ko‘zgu',
      custom: 'Individual rang',
    },
    ralGroups: {
      white: 'Oq va fil suyagi',
      grey: 'Kulrang va alyuminiy',
      dark: 'Antratsit va qora',
      red: 'Qizil',
      blue: 'Ko‘k',
      green: 'Yashil',
      yellow: 'Sariq va to‘q sariq',
      brown: 'Jigarrang',
    },
    selected: 'Tanlangan rang',
    onCoil: 'Rulonda',
    onFacade: 'Fasadda',
    inLife: 'Hayotda',
    inLifeAlt: '{name} — binodagi misol',
    note: 'Ekrandagi ranglar taxminiy. Haqiqiy rang fizik namuna orqali tasdiqlanadi.',
    customTitle: 'Individual rang buyurtma qiling',
    customText: 'RAL kodini yozing yoki jismoniy rang namunangizni yuboring — rulonni shu rangga bo‘yaymiz.',
    customLabel: 'RAL kodi yoki namuna tavsifi',
    customPlaceholder: 'Masalan: RAL 6027',
    custom: 'Individual rang',
    configure: 'Shu rangda konfiguratsiya qilish',
  },
  specs: {
    title: 'Mahsulotning texnik parametrlari',
    head: ['Parametr', 'Qiymat'],
    rows: [
      ['Alyuminiy qotishmasi', 'AA1100 / 1xxx'],
      ['Qo‘shimcha qotishma', '3003 — buyurtma asosida'],
      ['Alyuminiy qalinligi', '0,10–0,60 mm'],
      ['Rulon kengligi', '1000–1500 mm'],
      ['Standart kenglik', '1240 mm'],
      ['Maksimal og‘irlik', '5000 kg'],
      ['Ichki diametr', '405 yoki 505 mm'],
      ['Qoplama turlari', 'PE, PVDF, FEVE va boshqa qoplamalar'],
      ['Bo‘yoq turi', 'Buyurtmachining talabiga mos'],
      ['Qoplama qalinligi', 'Texnik talab asosida'],
      ['Orqa tomon qoplamasi', 'Buyurtma talabiga muvofiq'],
      ['Yaltiroqlik darajasi', '5–90 GU, individual talab asosida'],
      ['Himoya plyonkasi', '50 yoki 70 mikron'],
      ['Ishlab chiqarish quvvati', '500 tonna/oy'],
      ['Minimal buyurtma', '3 tonnadan'],
      ['Tayyorlash muddati', '7 kundan'],
    ],
    note: 'Maxsus rang, bo‘yoq, qoplama va texnik parametrlar bo‘yicha buyurtmalar individual tartibda kelishiladi.',
  },
  configurator: {
    title: 'Mahsulotingizni individual tanlang',
    intro: 'Ishlab chiqarishingizga mos parametrlarni tanlang yoki individual talablaringizni kiriting.',
    fields: {
      use: 'Qo‘llanish sohasi',
      alloy: 'Alyuminiy qotishmasi',
      thickness: 'Qalinlik',
      width: 'Rulon kengligi',
      coating: 'Qoplama turi',
      colour: 'Rang va tekstura',
      gloss: 'Yaltiroqlik darajasi',
      film: 'Himoya plyonkasi',
      antiScratch: 'Anti-scratch qoplamasi',
      tonnes: 'Buyurtma hajmi',
    },
    coatingOptions: { PE: 'PE', PVDF: 'PVDF', FEVE: 'FEVE', custom: 'Individual qoplama', advice: 'Mutaxassis tavsiyasi' },
    coatingName: 'Kerakli qoplama yoki bo‘yoq nomi',
    coatingNamePlaceholder: 'Masalan: epoksid bo‘yoq',
    standard: 'standart',
    yes: 'Kerak',
    no: 'Kerak emas',
    specTitle: 'Spetsifikatsiya',
    copy: 'Spetsifikatsiyani nusxalash',
    copied: 'Nusxalandi',
    copyFailed: 'Nusxalab bo‘lmadi — matnni qo‘lda belgilang',
    individual: 'Individual kelishuv talab qilinadi',
    advice: 'Tavsiya',
    notices: {
      alloy: '3003 qotishmasi buyurtma asosida tayyorlanadi.',
      custom: 'Individual rang RAL kodi yoki jismoniy namuna bo‘yicha kelishiladi.',
      customCoating: 'Individual qoplama texnik talablaringiz asosida alohida kelishiladi.',
      volumeLow: 'Minimal buyurtma 3 tonnadan. Kichikroq hajm alohida kelishiladi.',
      volumeHigh: 'Hajm oylik quvvatdan (500 tonna) katta — yetkazish jadvali alohida kelishiladi.',
      gloss: 'Bu rang turi uchun tanlangan yaltiroqlik odatiy emas — namuna orqali kelishiladi.',
      glossPvdf: 'PVDF odatda mat va yarim mat bo‘ladi. 40 GU dan yuqori yaltiroqlik alohida kelishiladi.',
      outdoorPe: 'Tashqi muhitda ishlatiladigan mahsulotlar uchun PVDF yoki FEVE qoplamasi mosroq.',
    },
  },
  why: {
    title: 'Nega ALSTAR?',
    items: [
      { title: 'Mahalliy ishlab chiqarish', text: 'O‘zbekistonda ishlab chiqarilgan mahsulot orqali importga bog‘liqlikni kamaytirish imkoniyati.' },
      { title: 'Individual buyurtma', text: 'Buyurtmachining rang, bo‘yoq, qoplama, tekstura va texnik talablariga mos mahsulot ishlab chiqarish.' },
      { title: 'Qisqa ishlab chiqarish muddati', text: 'Buyurtma parametrlari va hajmiga qarab kelishilgan muddatlarda tayyorlash.' },
      { title: 'Ulgurji savdo', text: 'Sanoat korxonalari uchun katta hajmdagi buyurtmalar.' },
      { title: 'Keng ishlab chiqarish imkoniyatlari', text: 'Standart ranglar va qoplamalar bilan cheklanmagan holda, individual ishlab chiqarish yechimlarini taklif etish.' },
      { title: 'Sifat nazorati', text: 'Mahsulot parametrlarini laboratoriya sinovlari orqali nazorat qilish.' },
      { title: 'Logistika qulayligi', text: 'Mahalliy ishlab chiqaruvchi bilan bevosita ishlash imkoniyati.' },
      { title: 'Doimiy hamkorlik', text: 'Muntazam ravishda alyuminiy xomashyo xarid qiluvchi korxonalar bilan uzoq muddatli hamkorlik.' },
    ],
  },
  process: {
    title: 'Qanday buyurtma berish mumkin?',
    steps: [
      { title: 'Ariza qoldirish', text: 'Mijoz kompaniyasi va mahsulot talablarini yuboradi.' },
      { title: 'Texnik parametrlarni kelishish', text: 'Buyurtmachiga kerakli rang, bo‘yoq, qoplama, tekstura, qalinlik, kenglik va mahsulot hajmi aniqlanadi.' },
      { title: 'Tijorat taklifi', text: 'Narx, muddat va yetkazib berish shartlari kelishiladi.' },
      { title: 'Ishlab chiqarish', text: 'Tasdiqlangan parametrlar asosida mahsulot tayyorlanadi.' },
      { title: 'Yetkazib berish', text: 'Tayyor mahsulot kelishilgan shartlar asosida xaridorga topshiriladi.' },
    ],
    cta: 'Buyurtma berish',
  },
  faq: {
    title: 'Ko‘p beriladigan savollar',
    items: [
      {
        q: 'ALSTAR alyuminiy rulonlarni boshqa korxonalarga ham sotadimi?',
        a: 'Ha. ALSTAR mahalliy va xorijiy ishlab chiqaruvchilar hamda ulgurji xaridorlar uchun individual talablar asosida bo‘yalgan alyuminiy rulonlarni ishlab chiqaradi va sotadi.',
      },
      { q: 'Minimal buyurtma hajmi qancha?', a: 'Minimal buyurtma hajmi mahsulot parametrlari asosida belgilanadi — 3 tonnadan.' },
      { q: 'Individual rangda buyurtma berish mumkinmi?', a: 'Ha. Ishlab chiqarish imkoniyatlarimiz standart ranglar katalogi bilan cheklanmaydi. RAL kodi yoki taqdim etilgan namuna asosida individual rang tayyorlash mumkin.' },
      { q: 'Qanday qalinlikdagi mahsulotlar mavjud?', a: 'Mahsulot qalinligi 0,10–0,60 mm oralig‘ida buyurtmachining texnik talablariga mos ravishda tanlanadi.' },
      {
        q: 'Qoplama turini qanday tanlash mumkin?',
        a: 'Qoplama turi mahsulotning qo‘llanish sohasi, foydalanish sharoiti va buyurtmachining texnik talablariga mos ravishda tanlanadi. PE, PVDF va FEVE bilan bir qatorda boshqa individual qoplamalar ham taklif etiladi.',
      },
      { q: 'Mahsulot namunasini olish mumkinmi?', a: 'Namuna olish shartlarini ALSTAR savdo bo‘limi bilan kelishish mumkin.' },
      {
        q: 'Mahsulot narxi qanday hisoblanadi?',
        a: 'Narx alyuminiy qalinligi, kengligi, rang, bo‘yoq, qoplama turi, buyurtma hajmi va individual texnik talablar asosida hisoblanadi.',
      },
      { q: 'Buyurtma qancha vaqtda tayyorlanadi?', a: 'Tayyorlash muddati buyurtma hajmi va texnik parametrlar asosida kelishiladi.' },
      {
        q: 'Xorijiy korxonalar ham xarid qilishi mumkinmi?',
        a: 'Xorijiy xaridorlar eksport va yetkazib berish shartlarini savdo bo‘limi bilan kelishishlari mumkin.',
      },
    ],
  },
  order: {
    title: 'Ishlab chiqarishingizga mos alyuminiy xomashyo',
    text: 'ALSTAR bilan hamkorlikni boshlang. Individual rang, bo‘yoq, qoplama va texnik talablaringizga mos alyuminiy rulonlarga ulgurji buyurtma berish uchun ariza qoldiring.',
    fields: {
      company: 'Kompaniya nomi',
      name: 'Ism va familiya',
      phone: 'Telefon raqami',
      email: 'Elektron pochta',
      place: 'Davlat va shahar',
      activity: 'Faoliyat yo‘nalishi',
      tonnes: 'Buyurtma hajmi, tonna',
      thickness: 'Alyuminiy qalinligi, mm',
      width: 'Rulon kengligi, mm',
      coating: 'Qoplama turi',
      colour: 'Rang yoki RAL kodi',
      extra: 'Qo‘shimcha texnik talablar',
    },
    choose: 'Tanlang',
    other: 'Boshqa',
    fromConfigurator: 'Konfiguratordan qo‘shildi',
    remove: 'Olib tashlash',
    submit: 'Tijorat taklifini olish',
    sending: 'Yuborilmoqda…',
    successTitle: 'Arizangiz qabul qilindi',
    success: 'Rahmat! ALSTAR savdo bo‘limi siz bilan bog‘lanib, tijorat taklifini tayyorlaydi.',
    again: 'Yana ariza yuborish',
    errors: {
      required: 'Bu maydonni to‘ldiring',
      phone: 'Telefon raqamini to‘liq yozing',
      email: 'Elektron pochta manzilini tekshiring',
      tonnes: 'Hajmni raqam bilan yozing',
      check: 'Belgilangan maydonlarni tekshiring.',
      limit: 'Juda ko‘p ariza yuborildi. Birozdan so‘ng urinib ko‘ring yoki bizga qo‘ng‘iroq qiling.',
      failed: 'Ariza yuborilmadi. Yozganlaringiz saqlanib turibdi — qayta urinib ko‘ring yoki bizga qo‘ng‘iroq qiling.',
    },
    contactTitle: 'Savdo bo‘limi',
  },
};

const ru: FactoryText = {
  metaTitle: 'Производство и оптовая продажа окрашенных алюминиевых рулонов | ALSTAR',
  metaDescription:
    'ALSTAR — производство и оптовая продажа алюминиевых рулонов с индивидуальным подбором цвета, краски, покрытия и текстуры.',
  keywords:
    'алюминиевая фольга оптом, окрашенный алюминий в рулонах, купить алюминиевую фольгу, окрашенный алюминиевый рулон, производство алюминиевых рулонов, алюминиевое сырьё для ACP-панелей, алюминиевая фольга Ташкент',
  kicker: 'ALSTAR — завод по окраске алюминиевых рулонов',
  title: 'Производство и продажа окрашенных алюминиевых рулонов',
  intro:
    'Окрашенные алюминиевые рулоны для ACP-панелей и других промышленных изделий. Производство по индивидуальным требованиям заказчика к цвету, краске, покрытию и техническим параметрам, оптовые поставки.',
  getQuote: 'Получить коммерческое предложение',
  chooseProduct: 'Подобрать продукт',
  coil: 'Окрашенный алюминиевый рулон',
  units: { comma: true, tonne: 'т', mm: 'мм', micron: 'мкм', perMonth: 'т/мес.' },
  about: {
    title: 'О заводе',
    paragraphs: [
      'ALSTAR — производственное предприятие, которое специализируется на окраске алюминиевых рулонов и нанесении различных декоративных и защитных покрытий.',
      'Наряду с собственной продукцией мы производим и продаём оптом окрашенные алюминиевые рулоны для местных и зарубежных промышленных предприятий.',
      'Наши производственные возможности не ограничиваются стандартными цветами и покрытиями. Каждый продукт изготавливается по индивидуальным требованиям заказчика.',
    ],
    photoAlt: 'Завод ALSTAR: производственный цех и линия',
    facts: [
      { value: '500 тонн', label: 'Производственная мощность в месяц' },
      { value: '1500 мм', label: 'Максимальная ширина рулона' },
      { value: '0,10–0,60 мм', label: 'Толщина алюминия' },
      { value: '5 тонн', label: 'Максимальный вес рулона' },
    ],
  },
  product: {
    title: 'Что такое окрашенная алюминиевая фольга?',
    paragraphs: [
      'Окрашенная алюминиевая фольга — тонкий алюминиевый материал с декоративными и защитными покрытиями, который служит сырьём для производства различных промышленных изделий.',
      'Цвет, краска, покрытие и текстура подбираются под требования заказчика. Готовый материал поставляется в рулонах.',
    ],
    featuresTitle: 'Основные свойства продукта',
    features: [
      'Малый вес',
      'Стойкость к коррозии',
      'Легко гнётся и принимает форму',
      'Индивидуальный выбор цвета и краски',
      'Различные декоративные и защитные покрытия',
      'Стойкость к внешней среде — в зависимости от покрытия',
      'Удобство обработки',
    ],
    views: { coil: 'Рулон', side: 'Вид сбоку' },
    sideAlt: 'Алюминиевый рулон сбоку: внутренний диаметр 405 или 505 мм',
    inner: 'Внутренний диаметр',
  },
  acp: {
    title: 'Основа ACP-панели',
    paragraphs: [
      'Алюминиевая композитная панель состоит из двух слоёв алюминия и специального сердечника между ними.',
      'Внешний слой алюминия определяет цвет, текстуру, внешний вид и защитные свойства панели. Задний слой помогает сохранить целостность конструкции и стабильность формы.',
      'Качество, толщина и тип покрытия алюминиевого слоя напрямую влияют на свойства готовой ACP-панели.',
      'ALSTAR предлагает рулоны для внешнего и заднего слоя и другим производителям ACP-панелей.',
    ],
    layersAlt: 'Схема шести слоёв ACP-панели, два слоя алюминия выделены красным',
    layers: [
      { name: 'Защитная плёнка' },
      { name: 'Декоративное лакокрасочное покрытие' },
      { name: 'Слой алюминия', note: 'Внешний' },
      { name: 'Сердечник PE / FR-B1 / FR-A2' },
      { name: 'Слой алюминия', note: 'Задний' },
      { name: 'Защитное покрытие задней стороны' },
    ],
    highlight: 'Из рулона ALSTAR',
  },
  applications: {
    title: 'Где применяется наша продукция?',
    intro: 'Алюминиевые рулоны ALSTAR служат сырьём не только для ACP-панелей, но и для многих других промышленных изделий. Цвет, краска и тип покрытия подбираются под условия эксплуатации изделия.',
    items: [
      { title: 'Композитные панели ACP', text: 'Производство внешних и задних алюминиевых слоёв композитных панелей.' },
      { title: 'Роллеты и жалюзи', text: 'Производство защитных ламелей и металлических профилей для окон и дверей.' },
      { title: 'Гаражные ворота', text: 'Изготовление металлических элементов рулонных и секционных ворот.' },
      { title: 'Кровельные материалы', text: 'Производство металлических кровельных покрытий и водосточных систем.' },
      { title: 'Подвесные потолки', text: 'Производство декоративных металлических потолков и алюминиевых реек.' },
      { title: 'Сэндвич-панели', text: 'Производство металлических обшивок сэндвич-панелей по техническим требованиям.' },
      { title: 'Фасадные системы', text: 'Изготовление алюминиевых кассет и декоративных элементов фасада.' },
      { title: 'Рекламная индустрия', text: 'Рекламные конструкции, вывески и декоративные металлические элементы.' },
      { title: 'Бытовая техника', text: 'Декоративные металлические детали и элементы корпуса бытовой техники.' },
      { title: 'Мебельная промышленность', text: 'Мебельные фасады и декоративные металлические покрытия.' },
    ],
  },
  customers: {
    title: 'С кем мы сотрудничаем?',
    text: 'ALSTAR производит и поставляет алюминиевые рулоны промышленным предприятиям, производителям, дистрибьюторам и оптовым покупателям — с индивидуальным цветом, краской, покрытием и техническими параметрами.',
    listTitle: 'Основные покупатели',
    items: [
      'Заводы — производители ACP-панелей',
      'Производители роллет и жалюзи',
      'Производители гаражных ворот',
      'Производители фасадных материалов',
      'Заводы строительных материалов',
      'Предприятия металлообработки',
      'Мебельные фабрики',
      'Производители рекламной продукции',
      'Дистрибьюторы алюминиевого сырья',
      'Оптовые торговые компании',
    ],
    cta: 'Начать сотрудничество',
  },
  coatings: {
    title: 'Широкие возможности цвета и покрытия',
    items: [
      {
        title: 'Цвета',
        subtitle: 'Индивидуальные цветовые решения',
        text: 'Изготовление различных цветов под требования заказчика к дизайну и производству.',
        rows: [
          ['Система цветов', 'RAL и индивидуальные цвета'],
          ['Подбор цвета', 'По коду или образцу'],
          ['Цветовые эффекты', 'Стандартные и специальные'],
          ['Главное преимущество', 'Выбор цвета не ограничен каталогом'],
        ],
      },
      {
        title: 'Краски и покрытия',
        subtitle: 'Индивидуальные технические решения',
        text: 'Краски и покрытия под область применения и условия эксплуатации изделия.',
        rows: [
          ['Типы покрытия', 'PE, PVDF, FEVE и другие'],
          ['Тип краски', 'По требованиям заказа'],
          ['Толщина покрытия', 'По техническим требованиям'],
          ['Главное преимущество', 'Индивидуальный подбор покрытия'],
        ],
      },
      {
        title: 'Текстуры и эффекты поверхности',
        subtitle: 'Индивидуальные декоративные решения',
        text: 'Декоративные поверхности под требования к внешнему виду и дизайну изделия.',
        rows: [
          ['Вид поверхности', 'Матовая и глянцевая'],
          ['Декоративные текстуры', 'Дерево, мрамор и другие'],
          ['Специальные эффекты', 'Металлик, зеркало, перламутр'],
          ['Главное преимущество', 'Индивидуальный выбор поверхности и текстуры'],
        ],
      },
    ],
    choose: 'Выбрать в конфигураторе',
  },
  colours: {
    title: 'Цвет и текстура под ваше производство',
    text: 'ALSTAR окрашивает алюминиевые рулоны в стандартные и индивидуальные цвета, наносит различные декоративные текстуры и специальные эффекты поверхности.\n\nЦвета и текстуры в каталоге — лишь некоторые примеры наших производственных возможностей. Индивидуальные заказы каталогом не ограничены.',
    categoryLabel: 'Тип цвета и текстуры',
    categories: {
      ral: 'RAL Classic',
      matte: 'Матовый',
      glossy: 'Глянцевый',
      metallic: 'Металлик',
      wood: 'Дерево',
      marble: 'Мрамор',
      pearl: 'Перламутровый',
      mirror: 'Зеркало',
      custom: 'Индивидуальный цвет',
    },
    ralGroups: {
      white: 'Белые и слоновая кость',
      grey: 'Серые и алюминий',
      dark: 'Антрацит и чёрный',
      red: 'Красные',
      blue: 'Синие',
      green: 'Зелёные',
      yellow: 'Жёлтые и оранжевые',
      brown: 'Коричневые',
    },
    selected: 'Выбранный цвет',
    onCoil: 'На рулоне',
    onFacade: 'На фасаде',
    inLife: 'В жизни',
    inLifeAlt: '{name} — пример на здании',
    note: 'Цвета на экране приблизительные. Точный цвет утверждается по физическому образцу.',
    customTitle: 'Закажите индивидуальный цвет',
    customText: 'Укажите код RAL или пришлите физический образец — окрасим рулон в этот цвет.',
    customLabel: 'Код RAL или описание образца',
    customPlaceholder: 'Например: RAL 6027',
    custom: 'Индивидуальный цвет',
    configure: 'Собрать заказ в этом цвете',
  },
  specs: {
    title: 'Технические параметры продукта',
    head: ['Параметр', 'Значение'],
    rows: [
      ['Алюминиевый сплав', 'AA1100 / 1xxx'],
      ['Дополнительный сплав', '3003 — под заказ'],
      ['Толщина алюминия', '0,10–0,60 мм'],
      ['Ширина рулона', '1000–1500 мм'],
      ['Стандартная ширина', '1240 мм'],
      ['Максимальный вес', '5000 кг'],
      ['Внутренний диаметр', '405 или 505 мм'],
      ['Типы покрытия', 'PE, PVDF, FEVE и другие покрытия'],
      ['Тип краски', 'По требованиям заказчика'],
      ['Толщина покрытия', 'По техническим требованиям'],
      ['Покрытие задней стороны', 'По требованиям заказа'],
      ['Степень блеска', '5–90 GU, по индивидуальным требованиям'],
      ['Защитная плёнка', '50 или 70 мкм'],
      ['Производственная мощность', '500 т/мес.'],
      ['Минимальный заказ', 'от 3 тонн'],
      ['Срок изготовления', 'от 7 дней'],
    ],
    note: 'Заказы с особыми требованиями к цвету, краске, покрытию и техническим параметрам согласуются индивидуально.',
  },
  configurator: {
    title: 'Подберите продукт под свои требования',
    intro: 'Выберите параметры под ваше производство или укажите индивидуальные требования.',
    fields: {
      use: 'Область применения',
      alloy: 'Алюминиевый сплав',
      thickness: 'Толщина',
      width: 'Ширина рулона',
      coating: 'Тип покрытия',
      colour: 'Цвет и текстура',
      gloss: 'Степень блеска',
      film: 'Защитная плёнка',
      antiScratch: 'Покрытие Anti-scratch',
      tonnes: 'Объём заказа',
    },
    coatingOptions: { PE: 'PE', PVDF: 'PVDF', FEVE: 'FEVE', custom: 'Индивидуальное покрытие', advice: 'Рекомендация специалиста' },
    coatingName: 'Название нужного покрытия или краски',
    coatingNamePlaceholder: 'Например: эпоксидная краска',
    standard: 'стандарт',
    yes: 'Нужно',
    no: 'Не нужно',
    specTitle: 'Спецификация',
    copy: 'Скопировать спецификацию',
    copied: 'Скопировано',
    copyFailed: 'Не удалось скопировать — выделите текст вручную',
    individual: 'Требуется индивидуальное согласование',
    advice: 'Рекомендация',
    notices: {
      alloy: 'Сплав 3003 изготавливается под заказ.',
      custom: 'Индивидуальный цвет согласуется по коду RAL или физическому образцу.',
      customCoating: 'Индивидуальное покрытие согласуется отдельно по вашим техническим требованиям.',
      volumeLow: 'Минимальный заказ — от 3 тонн. Меньший объём согласуется отдельно.',
      volumeHigh: 'Объём больше месячной мощности (500 тонн) — график поставок согласуется отдельно.',
      gloss: 'Такой блеск нетипичен для этого вида цвета — согласуется по образцу.',
      glossPvdf: 'PVDF обычно матовый или полуматовый. Блеск выше 40 GU согласуется отдельно.',
      outdoorPe: 'Для изделий, которые работают на улице, лучше подходит покрытие PVDF или FEVE.',
    },
  },
  why: {
    title: 'Почему ALSTAR?',
    items: [
      { title: 'Местное производство', text: 'Продукция из Узбекистана помогает снизить зависимость от импорта.' },
      { title: 'Индивидуальный заказ', text: 'Производство под требования заказчика к цвету, краске, покрытию, текстуре и техническим параметрам.' },
      { title: 'Короткие сроки', text: 'Изготовление в согласованный срок — в зависимости от параметров и объёма.' },
      { title: 'Оптовая торговля', text: 'Крупные заказы для промышленных предприятий.' },
      { title: 'Широкие производственные возможности', text: 'Предлагаем индивидуальные производственные решения, не ограничиваясь стандартными цветами и покрытиями.' },
      { title: 'Контроль качества', text: 'Параметры продукции проверяются лабораторными испытаниями.' },
      { title: 'Удобная логистика', text: 'Прямая работа с местным производителем.' },
      { title: 'Постоянное партнёрство', text: 'Долгосрочная работа с предприятиями, которые регулярно закупают алюминиевое сырьё.' },
    ],
  },
  process: {
    title: 'Как сделать заказ?',
    steps: [
      { title: 'Заявка', text: 'Клиент присылает данные компании и требования к продукту.' },
      { title: 'Согласование технических параметров', text: 'Определяем нужные заказчику цвет, краску, покрытие, текстуру, толщину, ширину и объём продукции.' },
      { title: 'Коммерческое предложение', text: 'Согласуем цену, сроки и условия поставки.' },
      { title: 'Производство', text: 'Изготавливаем продукцию по утверждённым параметрам.' },
      { title: 'Доставка', text: 'Передаём готовую продукцию покупателю на согласованных условиях.' },
    ],
    cta: 'Сделать заказ',
  },
  faq: {
    title: 'Частые вопросы',
    items: [
      {
        q: 'Продаёт ли ALSTAR алюминиевые рулоны другим предприятиям?',
        a: 'Да. ALSTAR производит и продаёт окрашенные алюминиевые рулоны по индивидуальным требованиям местным и зарубежным производителям и оптовым покупателям.',
      },
      { q: 'Какой минимальный объём заказа?', a: 'Минимальный объём зависит от параметров продукта — от 3 тонн.' },
      { q: 'Можно ли заказать индивидуальный цвет?', a: 'Да. Наши производственные возможности не ограничены каталогом стандартных цветов. Индивидуальный цвет можно изготовить по коду RAL или предоставленному образцу.' },
      { q: 'Какая толщина доступна?', a: 'Толщина подбирается под технические требования заказчика в диапазоне 0,10–0,60 мм.' },
      {
        q: 'Как выбрать тип покрытия?',
        a: 'Тип покрытия выбирают по области применения изделия, условиям эксплуатации и техническим требованиям заказчика. Наряду с PE, PVDF и FEVE мы предлагаем и другие индивидуальные покрытия.',
      },
      { q: 'Можно ли получить образец?', a: 'Условия получения образца можно согласовать с отделом продаж ALSTAR.' },
      {
        q: 'Как рассчитывается цена?',
        a: 'Цена зависит от толщины и ширины алюминия, цвета, краски, типа покрытия, объёма заказа и индивидуальных технических требований.',
      },
      { q: 'За какое время готовится заказ?', a: 'Срок изготовления согласуется исходя из объёма и технических параметров.' },
      {
        q: 'Могут ли покупать зарубежные компании?',
        a: 'Да, условия экспорта и поставки зарубежные покупатели могут согласовать с отделом продаж.',
      },
    ],
  },
  order: {
    title: 'Алюминиевое сырьё под ваше производство',
    text: 'Начните сотрудничество с ALSTAR. Оставьте заявку на оптовый заказ алюминиевых рулонов под ваши требования к цвету, краске, покрытию и техническим параметрам.',
    fields: {
      company: 'Название компании',
      name: 'Имя и фамилия',
      phone: 'Номер телефона',
      email: 'Электронная почта',
      place: 'Страна и город',
      activity: 'Направление деятельности',
      tonnes: 'Объём заказа, тонн',
      thickness: 'Толщина алюминия, мм',
      width: 'Ширина рулона, мм',
      coating: 'Тип покрытия',
      colour: 'Цвет или код RAL',
      extra: 'Дополнительные технические требования',
    },
    choose: 'Выберите',
    other: 'Другое',
    fromConfigurator: 'Добавлено из конфигуратора',
    remove: 'Убрать',
    submit: 'Получить коммерческое предложение',
    sending: 'Отправляем…',
    successTitle: 'Заявка принята',
    success: 'Спасибо! Отдел продаж ALSTAR свяжется с вами и подготовит коммерческое предложение.',
    again: 'Отправить ещё одну заявку',
    errors: {
      required: 'Заполните это поле',
      phone: 'Укажите номер телефона полностью',
      email: 'Проверьте адрес электронной почты',
      tonnes: 'Укажите объём числом',
      check: 'Проверьте отмеченные поля.',
      limit: 'Отправлено слишком много заявок. Попробуйте позже или позвоните нам.',
      failed: 'Заявка не отправлена. Введённые данные сохранены — попробуйте ещё раз или позвоните нам.',
    },
    contactTitle: 'Отдел продаж',
  },
};

const en: FactoryText = {
  metaTitle: 'Prepainted Aluminium Coil: Manufacturing and Wholesale | ALSTAR',
  metaDescription:
    'ALSTAR manufactures and wholesales aluminium coil in custom colours, paints, coatings and textures.',
  keywords:
    'color coated aluminum coil, prepainted aluminum coil, aluminium foil wholesale, coated aluminium coil manufacturer, PVDF aluminium coil, aluminium coil for ACP, aluminium foil Tashkent',
  kicker: 'ALSTAR — aluminium coil coating plant',
  title: 'Prepainted aluminium coil: production and sales',
  intro:
    'Prepainted aluminium coil for ACP panels and other industrial products. Made to your individual colour, paint, coating and technical requirements and supplied wholesale.',
  getQuote: 'Get a quote',
  chooseProduct: 'Choose a product',
  coil: 'Prepainted aluminium coil',
  units: { comma: false, tonne: 't', mm: 'mm', micron: 'µm', perMonth: 't/month' },
  about: {
    title: 'About the plant',
    paragraphs: [
      'ALSTAR is a manufacturing company that specialises in painting aluminium coil and applying a variety of decorative and protective coatings.',
      'Alongside our own products, we make prepainted aluminium coil for industrial companies in Uzbekistan and abroad, and sell it wholesale.',
      'Our production is not limited to standard colours and coatings. Every product is made to the customer’s individual requirements.',
    ],
    photoAlt: 'ALSTAR plant: the production hall and line',
    facts: [
      { value: '500 t', label: 'Monthly production capacity' },
      { value: '1500 mm', label: 'Maximum coil width' },
      { value: '0.10–0.60 mm', label: 'Aluminium thickness' },
      { value: '5 t', label: 'Maximum coil weight' },
    ],
  },
  product: {
    title: 'What is prepainted aluminium foil?',
    paragraphs: [
      'Prepainted aluminium foil is a thin aluminium material finished with decorative and protective coatings. It is used as a raw material for many industrial products.',
      'It is made in the colour, paint, coating and texture the customer needs and supplied in coils.',
    ],
    featuresTitle: 'Key properties',
    features: [
      'Light weight',
      'Corrosion resistance',
      'Easy to bend and form',
      'Custom choice of colour and paint',
      'A variety of decorative and protective coatings',
      'Outdoor durability, depending on the coating',
      'Easy to process',
    ],
    views: { coil: 'Coil', side: 'Side view' },
    sideAlt: 'Side view of an aluminium coil: inner diameter 405 or 505 mm',
    inner: 'Inner diameter',
  },
  acp: {
    title: 'The key component of an ACP panel',
    paragraphs: [
      'An aluminium composite panel consists of two aluminium layers with a special core between them.',
      'The outer aluminium layer defines the panel’s colour, texture, appearance and protection. The back layer helps keep the structure sound and the shape stable.',
      'The quality, thickness and coating of the aluminium directly affect the finished ACP panel.',
      'ALSTAR also supplies other ACP manufacturers with coil for both the outer and the back layer.',
    ],
    layersAlt: 'Diagram of the six layers of an ACP panel, the two aluminium layers highlighted in red',
    layers: [
      { name: 'Protective film' },
      { name: 'Decorative paint coating' },
      { name: 'Aluminium layer', note: 'Outer' },
      { name: 'PE / FR-B1 / FR-A2 core' },
      { name: 'Aluminium layer', note: 'Back' },
      { name: 'Protective back coating' },
    ],
    highlight: 'From ALSTAR coil',
  },
  applications: {
    title: 'Where is our product used?',
    intro: 'ALSTAR aluminium coil is a raw material not only for ACP panels but for many other industrial products. The colour, paint and coating are chosen to suit the conditions the product will be used in.',
    items: [
      { title: 'ACP composite panels', text: 'Production of the outer and back aluminium layers of composite panels.' },
      { title: 'Roller shutters and blinds', text: 'Production of protective slats and metal profiles for windows and doors.' },
      { title: 'Garage doors', text: 'Metal parts for roller and sectional doors.' },
      { title: 'Roofing materials', text: 'Production of metal roofing and rainwater systems.' },
      { title: 'Suspended ceilings', text: 'Production of decorative metal ceilings and aluminium slats.' },
      { title: 'Sandwich panels', text: 'Production of metal facings for sandwich panels to the required specification.' },
      { title: 'Façade systems', text: 'Aluminium cassettes and decorative façade elements.' },
      { title: 'Signage industry', text: 'Advertising structures, signs and decorative metal elements.' },
      { title: 'Home appliances', text: 'Decorative metal parts and housings for home appliances.' },
      { title: 'Furniture industry', text: 'Furniture fronts and decorative metal facings.' },
    ],
  },
  customers: {
    title: 'Who do we work with?',
    text: 'ALSTAR makes and supplies aluminium coil for industrial companies, manufacturers, distributors and wholesale buyers, with the colour, paint, coating and technical parameters tailored to each order.',
    listTitle: 'Main buyers',
    items: [
      'ACP panel factories',
      'Roller shutter and blind manufacturers',
      'Garage door manufacturers',
      'Façade material manufacturers',
      'Building material factories',
      'Metal processing companies',
      'Furniture factories',
      'Signage manufacturers',
      'Aluminium raw material distributors',
      'Wholesale trading companies',
    ],
    cta: 'Start working with us',
  },
  coatings: {
    title: 'A wide choice of colours and coatings',
    items: [
      {
        title: 'Colours',
        subtitle: 'Custom colour solutions',
        text: 'A wide variety of colours made to the customer’s design and production requirements.',
        rows: [
          ['Colour system', 'RAL and custom colours'],
          ['Colour selection', 'By code or sample'],
          ['Colour effects', 'Standard and special'],
          ['Main benefit', 'Colour choice not limited to the catalogue'],
        ],
      },
      {
        title: 'Paints and coatings',
        subtitle: 'Custom technical solutions',
        text: 'Paints and coatings to suit the product’s application and operating conditions.',
        rows: [
          ['Coating types', 'PE, PVDF, FEVE and others'],
          ['Paint type', 'To suit the order'],
          ['Coating thickness', 'To technical requirements'],
          ['Main benefit', 'Custom choice of coating'],
        ],
      },
      {
        title: 'Textures and surface effects',
        subtitle: 'Custom decorative solutions',
        text: 'Decorative surfaces to match the look and design the product needs.',
        rows: [
          ['Surface finish', 'Matte and glossy'],
          ['Decorative textures', 'Wood, marble and others'],
          ['Special effects', 'Metallic, mirror, pearlescent'],
          ['Main benefit', 'Custom choice of surface and texture'],
        ],
      },
    ],
    choose: 'Select in the configurator',
  },
  colours: {
    title: 'Colour and texture to suit your production',
    text: 'ALSTAR paints aluminium coil in standard and custom colours, with a variety of decorative textures and special surface effects.\n\nThe colours and textures in the catalogue are only some examples of what we can produce. Custom orders are not limited to the catalogue.',
    categoryLabel: 'Colour and texture type',
    categories: {
      ral: 'RAL Classic',
      matte: 'Matte',
      glossy: 'Glossy',
      metallic: 'Metallic',
      wood: 'Wood',
      marble: 'Marble',
      pearl: 'Pearlescent',
      mirror: 'Mirror',
      custom: 'Custom colour',
    },
    ralGroups: {
      white: 'White & ivory',
      grey: 'Grey & aluminium',
      dark: 'Anthracite & black',
      red: 'Red',
      blue: 'Blue',
      green: 'Green',
      yellow: 'Yellow & orange',
      brown: 'Brown',
    },
    selected: 'Selected colour',
    onCoil: 'On the coil',
    onFacade: 'On a façade',
    inLife: 'In real life',
    inLifeAlt: '{name} — example on a building',
    note: 'Screen colours are approximate. The exact colour is approved on a physical sample.',
    customTitle: 'Order a custom colour',
    customText: 'Give us a RAL code or send a physical sample, and we will paint the coil in that colour.',
    customLabel: 'RAL code or sample description',
    customPlaceholder: 'For example: RAL 6027',
    custom: 'Custom colour',
    configure: 'Configure in this colour',
  },
  specs: {
    title: 'Technical specification',
    head: ['Parameter', 'Value'],
    rows: [
      ['Aluminium alloy', 'AA1100 / 1xxx'],
      ['Additional alloy', '3003 — on request'],
      ['Aluminium thickness', '0.10–0.60 mm'],
      ['Coil width', '1000–1500 mm'],
      ['Standard width', '1240 mm'],
      ['Maximum weight', '5000 kg'],
      ['Inner diameter', '405 or 505 mm'],
      ['Coating types', 'PE, PVDF, FEVE and other coatings'],
      ['Paint type', 'To the customer’s requirements'],
      ['Coating thickness', 'To technical requirements'],
      ['Back coating', 'To order requirements'],
      ['Gloss level', '5–90 GU, to individual requirements'],
      ['Protective film', '50 or 70 µm'],
      ['Production capacity', '500 t/month'],
      ['Minimum order', 'from 3 t'],
      ['Lead time', 'from 7 days'],
    ],
    note: 'Orders with special colours, paints, coatings or technical parameters are agreed individually.',
  },
  configurator: {
    title: 'Tailor the product to your needs',
    intro: 'Choose the parameters that suit your production or enter your individual requirements.',
    fields: {
      use: 'Application',
      alloy: 'Aluminium alloy',
      thickness: 'Thickness',
      width: 'Coil width',
      coating: 'Coating type',
      colour: 'Colour and texture',
      gloss: 'Gloss level',
      film: 'Protective film',
      antiScratch: 'Anti-scratch coating',
      tonnes: 'Order volume',
    },
    coatingOptions: { PE: 'PE', PVDF: 'PVDF', FEVE: 'FEVE', custom: 'Custom coating', advice: 'Specialist’s recommendation' },
    coatingName: 'Name of the coating or paint you need',
    coatingNamePlaceholder: 'For example: epoxy paint',
    standard: 'standard',
    yes: 'Yes',
    no: 'No',
    specTitle: 'Specification',
    copy: 'Copy specification',
    copied: 'Copied',
    copyFailed: 'Could not copy — select the text manually',
    individual: 'Needs individual agreement',
    advice: 'Advice',
    notices: {
      alloy: 'Alloy 3003 is made on request.',
      custom: 'A custom colour is agreed by RAL code or physical sample.',
      customCoating: 'A custom coating is agreed separately, based on your technical requirements.',
      volumeLow: 'The minimum order is 3 t. Smaller volumes are agreed separately.',
      volumeHigh: 'The volume exceeds monthly capacity (500 t) — the delivery schedule is agreed separately.',
      gloss: 'This gloss is unusual for this type of colour — it is agreed on a sample.',
      glossPvdf: 'PVDF is usually matte or semi-matte. Gloss above 40 GU is agreed separately.',
      outdoorPe: 'PVDF or FEVE is a better choice for products used outdoors.',
    },
  },
  why: {
    title: 'Why ALSTAR?',
    items: [
      { title: 'Local production', text: 'Coil made in Uzbekistan helps you depend less on imports.' },
      { title: 'Made to order', text: 'Products made to the customer’s colour, paint, coating, texture and technical requirements.' },
      { title: 'Short lead times', text: 'Made within the agreed time, depending on parameters and volume.' },
      { title: 'Wholesale', text: 'Large-volume orders for industrial companies.' },
      { title: 'Broad production capabilities', text: 'Custom production solutions that go beyond standard colours and coatings.' },
      { title: 'Quality control', text: 'Product parameters are checked with laboratory tests.' },
      { title: 'Simple logistics', text: 'Work directly with a local manufacturer.' },
      { title: 'Long-term partnership', text: 'Lasting cooperation with companies that buy aluminium regularly.' },
    ],
  },
  process: {
    title: 'How to order',
    steps: [
      { title: 'Send a request', text: 'Tell us about your company and what the product must do.' },
      { title: 'Agree the technical parameters', text: 'We settle the colour, paint, coating, texture, thickness, width and volume you need.' },
      { title: 'Quote', text: 'We agree the price, lead time and delivery terms.' },
      { title: 'Production', text: 'We make the product to the approved parameters.' },
      { title: 'Delivery', text: 'You receive the finished product on the agreed terms.' },
    ],
    cta: 'Place an order',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Does ALSTAR sell aluminium coil to other companies?',
        a: 'Yes. ALSTAR makes and sells prepainted aluminium coil to individual requirements for manufacturers in Uzbekistan and abroad and for wholesale buyers.',
      },
      { q: 'What is the minimum order?', a: 'The minimum order depends on the product parameters and starts from 3 t.' },
      { q: 'Can I order a custom colour?', a: 'Yes. Our production is not limited to the standard colour catalogue. We can make a custom colour from a RAL code or a sample you provide.' },
      { q: 'What thicknesses are available?', a: 'Thickness is chosen to suit your technical requirements, from 0.10 to 0.60 mm.' },
      {
        q: 'How do I choose a coating?',
        a: 'The coating is chosen to suit the product’s application, its operating conditions and your technical requirements. Alongside PE, PVDF and FEVE, we also offer other custom coatings.',
      },
      { q: 'Can I get a sample?', a: 'You can agree the terms for a sample with the ALSTAR sales team.' },
      {
        q: 'How is the price calculated?',
        a: 'The price depends on aluminium thickness and width, colour, paint, coating type, order volume and individual technical requirements.',
      },
      { q: 'How long does an order take?', a: 'The lead time is agreed based on the volume and technical parameters.' },
      { q: 'Can companies abroad buy from you?', a: 'Yes, buyers abroad can agree export and delivery terms with the sales team.' },
    ],
  },
  order: {
    title: 'Aluminium raw material to suit your production',
    text: 'Start working with ALSTAR. Send a request to order aluminium coil wholesale, made to your individual colour, paint, coating and technical requirements.',
    fields: {
      company: 'Company name',
      name: 'Full name',
      phone: 'Phone number',
      email: 'Email',
      place: 'Country and city',
      activity: 'Line of business',
      tonnes: 'Order volume, t',
      thickness: 'Aluminium thickness, mm',
      width: 'Coil width, mm',
      coating: 'Coating type',
      colour: 'Colour or RAL code',
      extra: 'Additional technical requirements',
    },
    choose: 'Select',
    other: 'Other',
    fromConfigurator: 'Added from the configurator',
    remove: 'Remove',
    submit: 'Get a quote',
    sending: 'Sending…',
    successTitle: 'Request received',
    success: 'Thank you! The ALSTAR sales team will contact you and prepare a quote.',
    again: 'Send another request',
    errors: {
      required: 'Please fill in this field',
      phone: 'Enter the full phone number',
      email: 'Check the email address',
      tonnes: 'Enter the volume as a number',
      check: 'Please check the marked fields.',
      limit: 'Too many requests were sent. Try again later or call us.',
      failed: 'The request was not sent. Your entries are kept — try again or call us.',
    },
    contactTitle: 'Sales team',
  },
};

export const factoryText: Record<Locale, FactoryText> = { uz, ru, en };
