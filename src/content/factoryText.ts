// Texts of the coating plant page (/boyoq-zavodi/). Uzbek: Otabek's brief of 16 Dec 2026;
// Russian and English are translations of it. Data and limits: ./factory.ts.
//
// The order of `applications` follows `applicationIds`.
import type { Locale } from '../i18n';
import type { CategoryId, Coating, Notice, RalColour } from './factory';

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
    views: { coil: string; side: string; surface: string };
    sideAlt: string;
    surfaceAlt: string;
    inner: string;
  };
  acp: { title: string; paragraphs: string[]; layersAlt: string; layers: { name: string; note?: string }[]; highlight: string };
  applications: { title: string; intro: string; items: Item[] };
  customers: { title: string; text: string; listTitle: string; items: string[]; cta: string };
  coatings: {
    title: string;
    rows: { type: string; thickness: string; use: string; uv: string; gloss: string; benefits: string };
    items: Record<Coating, { full: string; text: string; thickness: string; use: string; uv: string; gloss: string; benefits: string }>;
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
    lifeTitle: string;
    lifeIntro: string;
    lifeAlt: string;
    configure: string;
  };
  specs: { title: string; head: [string, string]; rows: [string, string][] };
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
  metaTitle: 'Bo‘yalgan alyuminiy folga va rulonlar ishlab chiqarish va sotish | ALSTAR',
  metaDescription:
    'ALSTAR — Toshkentda ACP panellar, rolletlar va boshqa sanoat mahsulotlari uchun PE, PVDF va FEVE qoplamali alyuminiy rulonlar ishlab chiqarish va ulgurji sotish.',
  keywords:
    'alyuminiy folga sotib olish, alyuminiy folga ulgurji savdosi, bo‘yalgan alyuminiy rulon, alyuminiy rulon ishlab chiqarish, ACP panel uchun alyuminiy xomashyo, alyuminiy folga Toshkent',
  kicker: 'ALSTAR — alyuminiy rulonlarni bo‘yash zavodi',
  title: 'Bo‘yalgan alyuminiy rulonlar ishlab chiqarish va sotish',
  intro:
    'ACP panellar, rolletlar, garaj darvozalari va boshqa sanoat mahsulotlarini ishlab chiqaruvchilar uchun PE, PVDF va FEVE qoplamali alyuminiy rulonlar. Individual texnik parametrlar asosida ishlab chiqarish va ulgurji yetkazib berish.',
  getQuote: 'Tijorat taklifini olish',
  chooseProduct: 'Mahsulotni tanlash',
  coil: 'Bo‘yalgan alyuminiy rulon',
  units: { comma: true, tonne: 'tonna', mm: 'mm', micron: 'mikron', perMonth: 'tonna/oy' },
  about: {
    title: 'Zavod haqida',
    paragraphs: [
      'ALSTAR bo‘yoq zavodi — alyuminiy rulonlarga dekorativ va himoya qoplamalarini qo‘llashga ixtisoslashgan ishlab chiqarish korxonasi.',
      'Zavodimiz nafaqat ALSTAR kompozit panellari uchun, balki boshqa mahalliy va xorijiy ishlab chiqarish korxonalari uchun ham bo‘yalgan alyuminiy rulonlarni tayyorlash va ulgurji sotish imkoniyatiga ega.',
      'Mahsulotlar buyurtmachining ishlab chiqarish yo‘nalishi, texnik talablari, rang, tekstura, qalinlik va kenglik parametrlariga mos ravishda tayyorlanadi.',
    ],
    photoAlt: 'ALSTAR ishlab chiqarish sexi: liniya va alyuminiy rulon',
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
      'Bo‘yalgan alyuminiy folga — maxsus dekorativ va himoya qoplamasi bilan qoplangan yupqa alyuminiy material. U turli sanoat mahsulotlarini ishlab chiqarishda asosiy xomashyolardan biri sifatida foydalaniladi.',
      'Alyuminiy rulon shaklida yetkazib beriladi va ishlab chiqaruvchi korxonalarda kesish, egish, profillash hamda boshqa texnologik jarayonlar orqali qayta ishlanadi.',
    ],
    featuresTitle: 'Mahsulotning asosiy xususiyatlari',
    features: [
      'Yengil vazn',
      'Korroziyaga chidamlilik',
      'Egish va shakl berish imkoniyati',
      'Bir tekis dekorativ qoplama',
      'Turli rang va teksturalar',
      'Qoplama turiga qarab UV nurlari va atmosfera ta’siriga chidamlilik',
      'Sanoat uskunalarida qayta ishlashga qulaylik',
    ],
    views: { coil: 'Rulon', side: 'Yon tomondan', surface: 'Qoplama yuzasi' },
    sideAlt: 'Alyuminiy rulonning yon ko‘rinishi: ichki diametri 405 yoki 505 mm',
    surfaceAlt: 'Sadafsimon qoplama yuzasining yaqindan ko‘rinishi',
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
    intro: 'Alyuminiy rulonlar faqat ACP panel uchun emas — ular ko‘plab sanoat yo‘nalishlarida xomashyo bo‘lib xizmat qiladi.',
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
    text: 'ALSTAR sanoat korxonalari, ishlab chiqaruvchilar, distribyutorlar va ulgurji xaridorlar uchun individual texnik parametrlar asosida bo‘yalgan alyuminiy rulonlarni taklif etadi.',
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
    title: 'Uch xil qoplama — turli ishlab chiqarish talablari uchun',
    rows: {
      type: 'Qoplama turi',
      thickness: 'Qoplama qalinligi',
      use: 'Qo‘llanish sohasi',
      uv: 'UV nurlariga chidamlilik',
      gloss: 'Yaltiroqlik imkoniyatlari',
      benefits: 'Asosiy afzalliklari',
    },
    items: {
      PE: {
        full: 'Polyester',
        text: 'Interyer, dekorativ elementlar va atmosfera ta’siri cheklangan joylarda qo‘llaniladigan iqtisodiy jihatdan qulay qoplama.',
        thickness: '18 mikron',
        use: 'Interyer va dekorativ elementlar',
        uv: 'O‘rtacha',
        gloss: 'Matdan yaltiroqqacha',
        benefits: 'Iqtisodiy jihatdan qulay',
      },
      PVDF: {
        full: 'Polyvinylidene fluoride',
        text: 'Quyosh nurlari, yog‘ingarchilik va tashqi muhit ta’siriga yuqori chidamlilik talab qilinadigan mahsulotlar uchun.',
        thickness: '25 mikrondan',
        use: 'Fasad va boshqa tashqi konstruksiyalar',
        uv: 'Yuqori',
        gloss: 'Mat va yarim mat',
        benefits: 'Tashqi muhitga yuqori chidamlilik',
      },
      FEVE: {
        full: 'Fluoroethylene vinyl ether',
        text: 'Yuqori dekorativ xususiyatlar, to‘yingan ranglar, yaltiroqlik va atmosfera ta’siriga chidamlilik talab qilinadigan mahsulotlar uchun.',
        thickness: '25 mikrondan',
        use: 'Dekorativ fasad va reklama elementlari',
        uv: 'Yuqori',
        gloss: 'Matdan yuqori yaltiroqlikkacha',
        benefits: 'To‘yingan rang va yaltiroqlik',
      },
    },
    choose: 'Konfiguratorda tanlash',
  },
  colours: {
    title: 'Ishlab chiqarishingizga mos rang va tekstura',
    text: 'ALSTAR standart RAL ranglari, dekorativ teksturalar va buyurtmachi tomonidan taqdim etilgan rang namunalari asosida alyuminiy rulonlarni bo‘yash imkoniyatini taklif etadi.',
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
    lifeTitle: 'Ranglar hayotda',
    lifeIntro: 'ALSTAR panellari bilan qoplangan fasad va interyerlar.',
    lifeAlt: 'Binodagi ALSTAR panellari',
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
      ['Qoplama turlari', 'PE / PVDF / FEVE'],
      ['PE qoplamasi', '18 mikron'],
      ['PVDF / FEVE qoplamasi', '25 mikrondan'],
      ['Orqa tomon qoplamasi', '5–8 mikron'],
      ['Yaltiroqlik darajasi', '5–90 GU'],
      ['Himoya plyonkasi', '50 yoki 70 mikron'],
      ['Ishlab chiqarish quvvati', '500 tonna/oy'],
      ['Minimal buyurtma', '3 tonnadan'],
      ['Tayyorlash muddati', '7 kundan'],
    ],
  },
  configurator: {
    title: 'O‘z mahsulotingizni konfiguratsiya qiling',
    intro: 'Parametrlarni tanlang — spetsifikatsiya o‘zi yig‘iladi va arizangizga qo‘shiladi.',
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
      { title: 'Individual buyurtma', text: 'Xaridorning ishlab chiqarish talablariga mos qalinlik, kenglik, rang va qoplama.' },
      { title: 'Qisqa ishlab chiqarish muddati', text: 'Buyurtma parametrlari va hajmiga qarab kelishilgan muddatlarda tayyorlash.' },
      { title: 'Ulgurji savdo', text: 'Sanoat korxonalari uchun katta hajmdagi buyurtmalar.' },
      { title: 'Rang tanlash imkoniyati', text: 'RAL ranglari va individual namunalar asosida bo‘yash.' },
      { title: 'Sifat nazorati', text: 'Mahsulot parametrlarini laboratoriya sinovlari orqali nazorat qilish.' },
      { title: 'Logistika qulayligi', text: 'Mahalliy ishlab chiqaruvchi bilan bevosita ishlash imkoniyati.' },
      { title: 'Doimiy hamkorlik', text: 'Muntazam ravishda alyuminiy xomashyo xarid qiluvchi korxonalar bilan uzoq muddatli hamkorlik.' },
    ],
  },
  process: {
    title: 'Qanday buyurtma berish mumkin?',
    steps: [
      { title: 'Ariza qoldirish', text: 'Mijoz kompaniyasi va mahsulot talablarini yuboradi.' },
      { title: 'Texnik parametrlarni kelishish', text: 'Qalinlik, kenglik, qoplama, rang va hajm aniqlanadi.' },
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
        a: 'Ha. ALSTAR boshqa ishlab chiqarish korxonalari va ulgurji xaridorlar uchun ham bo‘yalgan alyuminiy rulonlarni taklif etadi.',
      },
      { q: 'Minimal buyurtma hajmi qancha?', a: 'Minimal buyurtma hajmi mahsulot parametrlari asosida belgilanadi — 3 tonnadan.' },
      { q: 'Individual rangda buyurtma berish mumkinmi?', a: 'RAL kodi yoki jismoniy rang namunasi asosida individual rang tanlash mumkin.' },
      { q: 'Qanday qalinlikdagi mahsulotlar mavjud?', a: 'Mahsulot qalinligi 0,10–0,60 mm oralig‘ida buyurtmachining texnik talablariga mos ravishda tanlanadi.' },
      {
        q: 'Qoplama turini qanday tanlash mumkin?',
        a: 'PE, PVDF va FEVE qoplamalari yakuniy mahsulotning qo‘llanish sohasi va foydalanish sharoitiga qarab tanlanadi.',
      },
      { q: 'Mahsulot namunasini olish mumkinmi?', a: 'Namuna olish shartlarini ALSTAR savdo bo‘limi bilan kelishish mumkin.' },
      {
        q: 'Mahsulot narxi qanday hisoblanadi?',
        a: 'Narx alyuminiy qalinligi, kengligi, qoplama turi, rang, buyurtma hajmi va boshqa texnik talablar asosida hisoblanadi.',
      },
      { q: 'Buyurtma qancha vaqtda tayyorlanadi?', a: 'Tayyorlash muddati buyurtma hajmi va texnik parametrlar asosida kelishiladi.' },
      {
        q: 'Xorijiy korxonalar ham xarid qilishi mumkinmi?',
        a: 'Xorijiy xaridorlar eksport va yetkazib berish shartlarini savdo bo‘limi bilan kelishishlari mumkin.',
      },
    ],
  },
  order: {
    title: 'Ishlab chiqarishingiz uchun alyuminiy xomashyo',
    text: 'ALSTAR bilan hamkorlikni boshlang. Ishlab chiqarishingizga mos alyuminiy rulonlarni tanlash, narxlarni aniqlash va individual tijorat taklifini olish uchun ariza qoldiring.',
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
  metaTitle: 'Окрашенная алюминиевая фольга и рулоны: производство и продажа | ALSTAR',
  metaDescription:
    'ALSTAR — производство и оптовая продажа алюминиевых рулонов с покрытием PE, PVDF и FEVE в Ташкенте: для ACP-панелей, роллет и других промышленных изделий.',
  keywords:
    'алюминиевая фольга оптом, окрашенный алюминий в рулонах, купить алюминиевую фольгу, окрашенный алюминиевый рулон, производство алюминиевых рулонов, алюминиевое сырьё для ACP-панелей, алюминиевая фольга Ташкент',
  kicker: 'ALSTAR — завод по окраске алюминиевых рулонов',
  title: 'Производство и продажа окрашенных алюминиевых рулонов',
  intro:
    'Алюминиевые рулоны с покрытием PE, PVDF и FEVE для производителей ACP-панелей, роллет, гаражных ворот и других промышленных изделий. Производство по индивидуальным техническим параметрам и оптовые поставки.',
  getQuote: 'Получить коммерческое предложение',
  chooseProduct: 'Подобрать продукт',
  coil: 'Окрашенный алюминиевый рулон',
  units: { comma: true, tonne: 'т', mm: 'мм', micron: 'мкм', perMonth: 'т/мес.' },
  about: {
    title: 'О заводе',
    paragraphs: [
      'Завод покрытий ALSTAR — производственное предприятие, которое специализируется на нанесении декоративных и защитных покрытий на алюминиевые рулоны.',
      'Мы выпускаем окрашенные алюминиевые рулоны не только для композитных панелей ALSTAR, но и для других местных и зарубежных производителей — с оптовыми поставками.',
      'Продукция изготавливается под направление производства заказчика, его технические требования, цвет, текстуру, толщину и ширину.',
    ],
    photoAlt: 'Производственный цех ALSTAR: линия и алюминиевый рулон',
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
      'Окрашенная алюминиевая фольга — тонкий алюминиевый материал со специальным декоративным и защитным покрытием. Это один из основных видов сырья для производства промышленных изделий.',
      'Материал поставляется в рулонах и перерабатывается на предприятиях: его режут, гнут, профилируют и обрабатывают другими способами.',
    ],
    featuresTitle: 'Основные свойства продукта',
    features: [
      'Малый вес',
      'Стойкость к коррозии',
      'Легко гнётся и принимает форму',
      'Равномерное декоративное покрытие',
      'Разные цвета и текстуры',
      'Стойкость к УФ-лучам и атмосферным воздействиям — в зависимости от типа покрытия',
      'Удобство обработки на промышленном оборудовании',
    ],
    views: { coil: 'Рулон', side: 'Вид сбоку', surface: 'Поверхность покрытия' },
    sideAlt: 'Алюминиевый рулон сбоку: внутренний диаметр 405 или 505 мм',
    surfaceAlt: 'Поверхность перламутрового покрытия крупным планом',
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
    intro: 'Алюминиевые рулоны нужны не только для ACP-панелей — это сырьё для многих отраслей промышленности.',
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
    text: 'ALSTAR предлагает промышленным предприятиям, производителям, дистрибьюторам и оптовым покупателям окрашенные алюминиевые рулоны по индивидуальным техническим параметрам.',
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
    title: 'Три вида покрытия — под разные задачи производства',
    rows: {
      type: 'Тип покрытия',
      thickness: 'Толщина покрытия',
      use: 'Область применения',
      uv: 'Стойкость к УФ-лучам',
      gloss: 'Возможности блеска',
      benefits: 'Основные преимущества',
    },
    items: {
      PE: {
        full: 'Polyester',
        text: 'Экономичное покрытие для интерьеров, декоративных элементов и мест с ограниченным атмосферным воздействием.',
        thickness: '18 мкм',
        use: 'Интерьеры и декоративные элементы',
        uv: 'Средняя',
        gloss: 'От матового до глянцевого',
        benefits: 'Экономичность',
      },
      PVDF: {
        full: 'Polyvinylidene fluoride',
        text: 'Для изделий, которым нужна высокая стойкость к солнцу, осадкам и внешней среде.',
        thickness: 'от 25 мкм',
        use: 'Фасады и другие наружные конструкции',
        uv: 'Высокая',
        gloss: 'Матовый и полуматовый',
        benefits: 'Высокая стойкость к внешней среде',
      },
      FEVE: {
        full: 'Fluoroethylene vinyl ether',
        text: 'Для изделий, где важны декоративность, насыщенный цвет, блеск и стойкость к атмосферным воздействиям.',
        thickness: 'от 25 мкм',
        use: 'Декоративные фасады и рекламные элементы',
        uv: 'Высокая',
        gloss: 'От матового до высокого глянца',
        benefits: 'Насыщенный цвет и блеск',
      },
    },
    choose: 'Выбрать в конфигураторе',
  },
  colours: {
    title: 'Цвет и текстура под ваше производство',
    text: 'ALSTAR окрашивает алюминиевые рулоны в стандартные цвета RAL, наносит декоративные текстуры и подбирает цвет по образцу заказчика.',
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
    lifeTitle: 'Цвета в жизни',
    lifeIntro: 'Фасады и интерьеры с панелями ALSTAR.',
    lifeAlt: 'Панели ALSTAR на здании',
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
      ['Типы покрытия', 'PE / PVDF / FEVE'],
      ['Покрытие PE', '18 мкм'],
      ['Покрытие PVDF / FEVE', 'от 25 мкм'],
      ['Покрытие задней стороны', '5–8 мкм'],
      ['Степень блеска', '5–90 GU'],
      ['Защитная плёнка', '50 или 70 мкм'],
      ['Производственная мощность', '500 т/мес.'],
      ['Минимальный заказ', 'от 3 тонн'],
      ['Срок изготовления', 'от 7 дней'],
    ],
  },
  configurator: {
    title: 'Соберите свой продукт',
    intro: 'Выберите параметры — спецификация составится сама и попадёт в вашу заявку.',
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
      { title: 'Индивидуальный заказ', text: 'Толщина, ширина, цвет и покрытие под требования вашего производства.' },
      { title: 'Короткие сроки', text: 'Изготовление в согласованный срок — в зависимости от параметров и объёма.' },
      { title: 'Оптовая торговля', text: 'Крупные заказы для промышленных предприятий.' },
      { title: 'Выбор цвета', text: 'Окраска по RAL и индивидуальным образцам.' },
      { title: 'Контроль качества', text: 'Параметры продукции проверяются лабораторными испытаниями.' },
      { title: 'Удобная логистика', text: 'Прямая работа с местным производителем.' },
      { title: 'Постоянное партнёрство', text: 'Долгосрочная работа с предприятиями, которые регулярно закупают алюминиевое сырьё.' },
    ],
  },
  process: {
    title: 'Как сделать заказ?',
    steps: [
      { title: 'Заявка', text: 'Клиент присылает данные компании и требования к продукту.' },
      { title: 'Согласование параметров', text: 'Определяем толщину, ширину, покрытие, цвет и объём.' },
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
        a: 'Да. ALSTAR предлагает окрашенные алюминиевые рулоны другим производственным предприятиям и оптовым покупателям.',
      },
      { q: 'Какой минимальный объём заказа?', a: 'Минимальный объём зависит от параметров продукта — от 3 тонн.' },
      { q: 'Можно ли заказать индивидуальный цвет?', a: 'Да, цвет можно выбрать по коду RAL или по физическому образцу.' },
      { q: 'Какая толщина доступна?', a: 'Толщина подбирается под технические требования заказчика в диапазоне 0,10–0,60 мм.' },
      {
        q: 'Как выбрать тип покрытия?',
        a: 'PE, PVDF или FEVE выбирают по области применения готового изделия и условиям эксплуатации.',
      },
      { q: 'Можно ли получить образец?', a: 'Условия получения образца можно согласовать с отделом продаж ALSTAR.' },
      {
        q: 'Как рассчитывается цена?',
        a: 'Цена зависит от толщины и ширины алюминия, типа покрытия, цвета, объёма заказа и других технических требований.',
      },
      { q: 'За какое время готовится заказ?', a: 'Срок изготовления согласуется исходя из объёма и технических параметров.' },
      {
        q: 'Могут ли покупать зарубежные компании?',
        a: 'Да, условия экспорта и поставки зарубежные покупатели могут согласовать с отделом продаж.',
      },
    ],
  },
  order: {
    title: 'Алюминиевое сырьё для вашего производства',
    text: 'Начните сотрудничество с ALSTAR. Оставьте заявку, чтобы подобрать алюминиевые рулоны под ваше производство, уточнить цены и получить индивидуальное коммерческое предложение.',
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
  metaTitle: 'Prepainted Aluminium Coil & Foil — Manufacturer in Uzbekistan | ALSTAR',
  metaDescription:
    'ALSTAR makes and sells prepainted aluminium coil in Tashkent: PE, PVDF and FEVE coatings for ACP panels, roller shutters and other industrial products. Wholesale supply.',
  keywords:
    'color coated aluminum coil, prepainted aluminum coil, aluminium foil wholesale, coated aluminium coil manufacturer, PVDF aluminium coil, aluminium coil for ACP, aluminium foil Tashkent',
  kicker: 'ALSTAR — aluminium coil coating plant',
  title: 'Prepainted aluminium coil: production and sales',
  intro:
    'Aluminium coil with PE, PVDF and FEVE coatings for makers of ACP panels, roller shutters, garage doors and other industrial products. Made to your technical parameters and supplied wholesale.',
  getQuote: 'Get a quote',
  chooseProduct: 'Choose a product',
  coil: 'Prepainted aluminium coil',
  units: { comma: false, tonne: 't', mm: 'mm', micron: 'µm', perMonth: 't/month' },
  about: {
    title: 'About the plant',
    paragraphs: [
      'The ALSTAR coating plant specialises in applying decorative and protective coatings to aluminium coil.',
      'We make prepainted aluminium coil not only for ALSTAR composite panels but also for other manufacturers in Uzbekistan and abroad, and sell it wholesale.',
      'Every order is made to the customer’s line of production, technical requirements, colour, texture, thickness and width.',
    ],
    photoAlt: 'ALSTAR production hall: the line and an aluminium coil',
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
      'Prepainted aluminium foil is thin aluminium with a special decorative and protective coating. It is one of the main raw materials for many industrial products.',
      'It is supplied in coils and processed at the customer’s factory by cutting, bending, profiling and other methods.',
    ],
    featuresTitle: 'Key properties',
    features: [
      'Light weight',
      'Corrosion resistance',
      'Easy to bend and form',
      'Even decorative coating',
      'Wide range of colours and textures',
      'UV and weather resistance, depending on the coating',
      'Easy to process on industrial equipment',
    ],
    views: { coil: 'Coil', side: 'Side view', surface: 'Coating surface' },
    sideAlt: 'Side view of an aluminium coil: inner diameter 405 or 505 mm',
    surfaceAlt: 'Close-up of a pearlescent coating surface',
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
    intro: 'Aluminium coil is not only for ACP panels — it is a raw material for many industries.',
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
    text: 'ALSTAR supplies industrial companies, manufacturers, distributors and wholesale buyers with prepainted aluminium coil made to their own technical parameters.',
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
    title: 'Three coatings for different production needs',
    rows: {
      type: 'Coating type',
      thickness: 'Coating thickness',
      use: 'Application',
      uv: 'UV resistance',
      gloss: 'Gloss options',
      benefits: 'Main benefits',
    },
    items: {
      PE: {
        full: 'Polyester',
        text: 'A cost-effective coating for interiors, decorative elements and places with limited exposure to weather.',
        thickness: '18 µm',
        use: 'Interiors and decorative elements',
        uv: 'Medium',
        gloss: 'Matte to glossy',
        benefits: 'Cost-effective',
      },
      PVDF: {
        full: 'Polyvinylidene fluoride',
        text: 'For products that need high resistance to sun, rain and the outdoor environment.',
        thickness: 'from 25 µm',
        use: 'Façades and other outdoor structures',
        uv: 'High',
        gloss: 'Matte and semi-matte',
        benefits: 'High outdoor durability',
      },
      FEVE: {
        full: 'Fluoroethylene vinyl ether',
        text: 'For products that need a highly decorative look, saturated colour, gloss and weather resistance.',
        thickness: 'from 25 µm',
        use: 'Decorative façades and signage',
        uv: 'High',
        gloss: 'Matte to high gloss',
        benefits: 'Saturated colour and gloss',
      },
    },
    choose: 'Select in the configurator',
  },
  colours: {
    title: 'Colour and texture to suit your production',
    text: 'ALSTAR paints aluminium coil in standard RAL colours, decorative textures and colours matched to the customer’s sample.',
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
    lifeTitle: 'Colours in real life',
    lifeIntro: 'Façades and interiors finished with ALSTAR panels.',
    lifeAlt: 'ALSTAR panels on a building',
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
      ['Coating types', 'PE / PVDF / FEVE'],
      ['PE coating', '18 µm'],
      ['PVDF / FEVE coating', 'from 25 µm'],
      ['Back coating', '5–8 µm'],
      ['Gloss level', '5–90 GU'],
      ['Protective film', '50 or 70 µm'],
      ['Production capacity', '500 t/month'],
      ['Minimum order', 'from 3 t'],
      ['Lead time', 'from 7 days'],
    ],
  },
  configurator: {
    title: 'Configure your product',
    intro: 'Choose the parameters — the specification builds itself and goes into your request.',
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
      { title: 'Made to order', text: 'Thickness, width, colour and coating to suit your production.' },
      { title: 'Short lead times', text: 'Made within the agreed time, depending on parameters and volume.' },
      { title: 'Wholesale', text: 'Large-volume orders for industrial companies.' },
      { title: 'Choice of colour', text: 'Painting to RAL or to your own samples.' },
      { title: 'Quality control', text: 'Product parameters are checked with laboratory tests.' },
      { title: 'Simple logistics', text: 'Work directly with a local manufacturer.' },
      { title: 'Long-term partnership', text: 'Lasting cooperation with companies that buy aluminium regularly.' },
    ],
  },
  process: {
    title: 'How to order',
    steps: [
      { title: 'Send a request', text: 'Tell us about your company and what the product must do.' },
      { title: 'Agree the parameters', text: 'We settle thickness, width, coating, colour and volume.' },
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
        a: 'Yes. ALSTAR supplies prepainted aluminium coil to other manufacturers and to wholesale buyers.',
      },
      { q: 'What is the minimum order?', a: 'The minimum order depends on the product parameters and starts from 3 t.' },
      { q: 'Can I order a custom colour?', a: 'Yes, a custom colour can be chosen by RAL code or physical sample.' },
      { q: 'What thicknesses are available?', a: 'Thickness is chosen to suit your technical requirements, from 0.10 to 0.60 mm.' },
      {
        q: 'How do I choose a coating?',
        a: 'PE, PVDF or FEVE is chosen by the application of the finished product and its operating conditions.',
      },
      { q: 'Can I get a sample?', a: 'You can agree the terms for a sample with the ALSTAR sales team.' },
      {
        q: 'How is the price calculated?',
        a: 'The price depends on aluminium thickness and width, coating, colour, order volume and other technical requirements.',
      },
      { q: 'How long does an order take?', a: 'The lead time is agreed based on the volume and technical parameters.' },
      { q: 'Can companies abroad buy from you?', a: 'Yes, buyers abroad can agree export and delivery terms with the sales team.' },
    ],
  },
  order: {
    title: 'Aluminium raw material for your production',
    text: 'Start working with ALSTAR. Send a request to choose the right aluminium coil, check prices and get an individual quote.',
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
