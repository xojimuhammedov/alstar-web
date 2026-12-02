# Otabek (ALSTAR) — 30-noyabr xabarlari

Manba: Telegram chat, 09:23–09:25 (matn, 5 ta lokatsiya, 2 ta Yandex Disk havolasi, 4 ta ovozli xabar).
Ovozlar ElevenLabs Scribe orqali transkripsiya qilindi; noaniq joy Telegram transkripsiyasi bilan solishtirildi.

## Ovozli xabarlar — mazmuni
- Sayt deyarli tayyor (~99%), Otabekka juda yoqqan.
- "Ranglar va teksturalar" bo'limida bitta kam: 8 ta karta bor, aslida 9 ta bo'lishi kerak.
  Katalogda (АКП 2026, 9-bet "Mirror · Sparkling · Brush") **Brush — Золотой штрих (ALS-034)** turi bor, saytda uning kartasi yo'q edi.
- Loyihalar bo'limi oxirgi qolgan ish: obyektlar ro'yxati va lokatsiyalar bor, rasmlar Yandex Disk'da,
  lekin rasmlarga obyekt nomlari yozilmagan. Otabek sotuv bo'limidan nomlarni so'rab, keyin yuboradi.

## Matnli xabar — obyektlar va ishlatilgan ranglar
1. Askiya bozori ro'parasi — Mramor SShA va Qaymoq dub
2. Bodomzor — G1
3. Sergeli yarmarkasi — Gold
4. Fregat ro'parasi — Oq yaltiroq
5. Nyuport — G1
6. Xonobod — Oq yaltiroq va pudra
7. Yangi O'zbekiston — 3D travertin
8. Yangi O'zbekiston — Kofe rang
9. Nafta oil — G1
10. Namangan aeroporti — G1
11. Namangan plaza — G1
12. Chinobod sanatoriyasi — Oq yaltiroq
13. Qarshidagi sanatoriya

## Lokatsiyalar
| № | Obyekt | Koordinata |
|---|---|---|
| 1 | Askiya bozori | 41.283412, 69.251812 |
| 2 | Bodomzor | 41.332753, 69.296913 |
| 3 | Sergeli yarmarkasi | 41.211667, 69.230214 |
| 9 | Nafta oil | 41.244686, 69.282833 |
| 11 | Namangan plaza | 40.996678, 71.578041 |

## Yandex Disk
- `alstar dop` — https://disk.yandex.com/d/UhEZGyKwNIqejQ — 76 ta foto (DSC00001–00078), tayyor binolar.
  Ko'rinish bo'yicha guruhlar (nomlar Otabekdan kutilmoqda):
  - 001–017: och kulrang/antratsit vertikal panelli ofis binosi
  - 018–030: "Yourganizer" binosi — yog'och tekstura + kulrang tosh
  - 031–047: Sergeli — oltin/qora paviljonlar, naqshli panel, ustun (044 da "Sergeli tumani" yozuvi)
  - 051–067: oq ko'p qavatli turar joy + shisha fasad
  - 068–078: bej klassik bino
- `altitude 16.06.2026` — https://disk.yandex.ru/d/fZLERH76jDL0Dg — 33 ta foto + 47 ta video (130–540 MB):
  tog'dagi qurilayotgan obyekt, yog'och + oq "daraxt" naqshli panellar, ALSTAR plyonkasi bilan.

## Holat
| Talab | Holat |
|---|---|
| 9-karta (Brush) | ✅ Bosh sahifadagi "Ranglar va teksturalar"ga "Shtrixli (Brush) ranglar — Oltin shtrix" kartasi qo'shildi (uz/ru/en), `/ranglar/#special` ga olib boradi. Tor: 3×3 (desktop), planshet/mobil 2 ustunda 9-karta markazda. ⚠️ API ulangan production'da kartalar backend'dan keladi — adminkada ham "brush" turi qo'shilishi kerak. |
| Loyihalar — real obyektlar | ⏳ Fotolar nomlari Otabekdan kutilmoqda (sotuv bo'limi orqali) |
| Loyihalar — qo'shimcha fotolar | ✅ `/loyihalar/` oxiriga "Obyektlardan lavhalar" bloki qo'shildi: ikkala Yandex Disk papkasidan galereyada hali ishlatilmagan 21 ta rakurs (2-dekabr: 10 + 11) (`assets-src/shot-a###` = "alstar dop", `shot-b###` = "altitude", raqam = DSC fayl raqami). Har biri mavjud loyihaga bog'langan (`projectShots`, `src/content/projects.ts`). |
