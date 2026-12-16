# Otabek (ALSTAR) — 16-dekabr xabarlari (20:57–20:59)

Manba: Telegram chat "Otabek alstar", 16-dekabr 2026. "ALSTAR — Bo‘yoq zavodi, web sayt sahifasini
kengaytirish bo‘yicha texnik topshiriq" (5 qismli uzun matn) va 4 ta ovozli xabar (Telegram transkripsiyasi).

**Maqsad:** `/boyoq-zavodi/` sahifasi zavod haqidagi sahifadan bo‘yalgan alyuminiy rulonlarni ulgurji sotadigan
B2B savdo sahifasiga aylanadi. Boshqa sahifalar o‘zgarmaydi, dizayn uslubi saqlanadi.

## Ovozli xabarlar
| Vaqt | Mazmuni |
|---|---|
| 20:58 (0:34) | Matndagi ma’lumotlar saytga kiritilsin. Texnik xususiyatlar ham **hozir bazaviy holda** qo‘yilsin, keyin tasdiqlatib o‘zgartiriladi. |
| 20:58 (0:08) | Ulug‘bek aka (top menejer) ko‘rganidan keyin o‘zgartirish mumkin. |
| 20:59 (0:23) | Shu struktura bo‘yicha qilinsin. Rasmlar olingan, dizayner 320 ta rasmdan eng saralarini tayyorlab beradi. |
| 20:59 (0:08) | Tezroq qilib berish so‘raldi. |

## Holat
Saytda bo‘limlar 01–13 deb ketma-ket raqamlangan: topshiriqda 10 va 11-bo‘limlar yo‘q edi.

| Topshiriq | Holat |
|---|---|
| 00 Hero: yangi sarlavha, izoh, 2 ta tugma, rulon sarlavhaga tegmaydi | ✅ |
| 01 Zavod haqida, 4 ta ko‘rsatkich | ✅ Rasm hozircha bitta (`why-facility`), original fotolar kutilmoqda |
| 02 Bo‘yalgan alyuminiy folga nima, 3D rulon + yon ko‘rinish + yuza | ✅ |
| 03 ACP qatlamlari infografikasi, alyuminiy qatlamlar ajratilgan | ✅ |
| 04 Qo‘llanish sohalari, 10 ta kartochka | 🟡 Rasmlar o‘rnida chizmalar (`Illustrations.tsx`). ALSTAR stok rasmlarni rad etgan (2-dekabr), dizayner rasmlari kelgach almashtiriladi |
| 05 Potensial mijozlar | ✅ |
| 06 PE / PVDF / FEVE, 6 ta ko‘rsatkich | 🟡 Topshiriqda faqat qalinlik va tavsif bor edi. **UV, yaltiroqlik va qo‘llanish qatorlari tavsifdan chiqarib yozilgan, tasdiqlash kerak** |
| 07 Ranglar va teksturalar, rulon rangi o‘zgaradi, individual rang | ✅ Topshiriqdagi 8 ta toifa + avval saytda bo‘lgan "Ko‘zgu" saqlandi. "Hayotda" rasmlari va "Ranglar hayotda" galereyasi ham shu yerda |
| 08 Texnik jadval | 🟡 Bazaviy qiymatlar qo‘yildi, zavod mutaxassislari tasdiqlashi kerak |
| 09 Konfigurator | ✅ Topshiriqdagi "yuborilgan HTML fayl" chatda topilmadi, talablar bo‘yicha noldan yozildi |
| 12 Nega ALSTAR, 13 Buyurtma jarayoni, 14 FAQ | ✅ FAQ’da minimal buyurtma (3 tonnadan) va qalinlik (0,10–0,60 mm) jadvaldan olindi |
| 15 Ariza formasi | ✅ `POST /api/leads/` → adminkadagi "Arizalar" va Telegram (sozlangan bo‘lsa) |
| SEO: title, description, kalit so‘zlar, H1–H3, ALT | ✅ + FAQPage va Product JSON-LD |
| UZ / RU / EN | ✅ RU va EN — tarjima, ALSTAR ko‘rib chiqishi kerak |

## Texnik izohlar
- Matnlar: `src/content/factoryText.ts`. Raqamlar va cheklovlar: `src/content/factory.ts` (`limits`, `noticesFor`).
  Jadval o‘zgarsa, ikkala faylni ham yangilash kerak.
- API’da rulon parametrlari uchun alohida maydon yo‘q, shuning uchun ular arizaning `message` maydoniga
  "nomi: qiymati" ko‘rinishida, o‘zbekcha yoziladi.
- "Individual kelishuv" chiqadigan holatlar: 3003 qotishmasi, individual rang, 3 tonnadan kam, 500 tonnadan ko‘p,
  mat rang + 40 GU dan yuqori, yaltiroq rang + 60 GU dan past, PVDF + 40 GU dan yuqori. GU chegaralari **bizning taxmin**.
- PE + fasad yoki tom tanlansa, PVDF/FEVE tavsiya qilinadi.

## Otabekdan kerak
1. Texnik jadval va qoplama kartochkalaridagi qiymatlarning tasdig‘i.
2. Dizayner tanlagan zavod va qo‘llanish sohalari rasmlari.
3. Konfigurator HTML fayli, agar unda qo‘shimcha talab bo‘lsa.
