# Otabek (ALSTAR) — 2–3-dekabr xabarlari (2-dekabr 17:00 dan keyin)

Manba: Telegram chat "Otabek alstar", 2-dekabr 17:30–17:56 va 3-dekabr 16:27–17:11
(ovozli xabarlar, sayt skrinshotlari, 6 ta foto albom ≈ 47 ta foto).
Ovozlar Telegram transkripsiyasi orqali matnga o'girildi (bitta 2 soniyalik ovozda nutq aniqlanmadi).

## Ovozli xabarlar — mazmuni
| Vaqt | Nima deyildi | Nimaga tegishli |
|---|---|---|
| 17:30 | "Milliy naqshli bino" nomini o'zgartirish, sal qofiyali variant yozish | Loyihalar — `ornament` |
| 17:33 | "Ko'p qavatli bino" asosiy loyihalardan biri bo'lib turibdi, lekin uni ALSTAR qilmagan — orasiga tushib qolgan | Loyihalar — `white-tower` |
| 17:33 | Uni olib tashlab, o'rniga Bodomzor va Turkiston viloyatidagi binoni alohida-alohida loyiha qilish | Loyihalar |
| 17:34–17:35 | 6 ta foto albom + "ko'p filiallarini biz Oqtepa Lavashga qilib berganmiz" (transkripsiya noaniq: "cho'p hosil bo'lgan biz oq tepalashgan…") | Yangi loyiha — Oqtepa Lavash |
| 17:50 | Sayt deyarli tayyor; bir-ikki joyini ishxonadagi rahbariyatga ko'rsatishadi, katta o'zgarish bo'lmasa kerak | — |
| 17:54 | Bo'yoq zavodi → "Rang seriyalari" kartalari skrinshotiga javob (nutq aniqlanmadi) + "dizaynerimizning vaqti bo'lsa, orqasiga chotki qilib terib berishi mumkin" | Bo'yoq zavodi — `series` |
| 17:55 | "Ranglar hayotda" galereyasi skrinshotiga: "buni ham o'zgartirish kerak" | Bo'yoq zavodi — `lifeGallery` |
| 3-dek 16:27–17:11 | Ishlar holatini so'radi; javob: yuqoridagilar bugun qilib beriladi | — |

## Foto albomlar (17:34)
- 1-albom (10 ta, "1982" kanalidan forward): to'q ko'k/oq, naqshli (panjara) panelli 2 qavatli bino, qurilish jarayoni.
  Yozuv/vivyeska ko'rinmaydi — **qaysi obyektligi noma'lum**, Otabekdan so'rash kerak.
- Qolgan albomlar (10 + 6 + 10 + 10 + 1 ta): **Oqtepa Lavash** filiallari — qizil + yog'och teksturali panellar,
  to'q kulrang fasad, ALSTAR plyonkasidagi panellar, qurilish va tayyor holat.

## Holat
| Talab | Holat |
|---|---|
| "Milliy naqshli bino" → qofiyali nom | 🟡 Taklif qilindi: "Naqshi go'zal, fasadi mukammal" (ru: «Восточный орнамент — современный фасад», en: "Eastern ornament, modern façade"); finish matnida "milliy naqshli qoplama" qoldi. Otabek tasdiqlashi kerak (`nameToConfirm`). |
| "Ko'p qavatli bino"ni olib tashlash | ✅ `white-tower` loyihasi va uning rasmlari o'chirildi. |
| Bodomzor va Turkiston — alohida loyihalar | ✅ `bodomzor` ("Bodomzordagi ofis binosi", G1) va `turkiston` ("Turkiston viloyatidagi ofis binosi", `nameToConfirm`) — har biriga 3 tadan rasm; "Obyektlardan lavhalar"dagi rakurslar ham shu ikki loyihaga qayta bog'landi. Saytda 6 ta loyiha. |
| "Ranglar hayotda" — stok rasmlar o'rniga ALSTAR obyektlari | ✅ `lifeGallery`: Bodomzor, naqshli bino (2 rakurs), Turkiston (2 rakurs). |
| "Rang seriyalari" kartalari foni | 🟡 Marmar → Turkiston kulrang tosh teksturasi (`gallery-turkiston-2`). **Metallik** (ALS-008) va **Ko'zgu** (ALS-026) → dizayner 14–15-dekabrda yuborgan rasmlar (`series-metallic`, `series-mirror`). ALSTAR obyektlari emas. 14-dekabrda yuborilganlarini sotuv menejeri hali tasdiqlamagan. |
| Oqtepa Lavash — yangi loyiha | ✅ `oqtepa-lavash` — "“Oqtepa Lavash” filiallari" (ru/en ham), panellar: qizil va yog'och teksturali, to'q kulrang fasad; ro'yxatda 2-o'rinda, saytda endi 7 ta loyiha. Rasmlar Telegram'dan olindi (forward qilingan 1-albomdan tashqari hammasi — 37 ta foto, 1280 px gacha siqilgan): 01 = tayyor filial (Telegram xabar 576743, 922×576 — 1600 px gacha yetmaydi), 02 = qizil ramka + yog'och reyka (576735), 03 = burchak detali (576736). Nom va ta'rifni Otabek tasdiqlashi kerak (`nameToConfirm`); asl (siqilmagan) fotolar kelsa, `assets-src/gallery-oqtepa-lavash-*.png` almashtiriladi. |
| Noma'lum ko'k/oq naqshli bino (1-albom) | ❓ Qaysi obyekt ekanini Otabekdan so'rash. |

Eslatma: statik loyihalar har doim ko'rsatiladi; admin paneldan (API) kelgan loyihalar faqat **qo'shimcha** sifatida
qo'shiladi (`useApiProjects`, statik ro'yxatdagi slug'lar o'tkazib yuboriladi).
⚠️ Agar adminkada `glass-office` yoki `white-tower` slug'li loyiha bo'lsa, u endi filtrlanmaydi va saytda yana chiqadi —
adminkada tekshirib, "Ko'p qavatli bino"ni o'chirish yoki yashirish kerak (backend repolarida bu slug'lar topilmadi, jonli bazani tekshirib bo'lmadi).

2-dekabr 17:00 dan oldingi talablar (masalan, Kumushkon rasmlarini C16xx videolaridan kadrlar bilan almashtirish)
bu hujjatda ko'rib chiqilmagan.
