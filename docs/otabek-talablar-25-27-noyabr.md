# Otabek (ALSTAR) — 25–27-noyabr talablari

Manba: Telegram chat (matn + 18 ta ovozli xabar, ElevenLabs Scribe orqali transkripsiya).

## Ovozli xabarlar (25-noyabr, 18:31–18:37) — saytni ko'rib chiqqandan keyin
- Bosh sahifa yaxshi. "Nega ALSTAR" — video yuboradi; hozircha eski videoni qo'yib turish.
- Mahsulotlar: "Barcha mahsulotlar" tugmasi — yo mahsulotlar sahifasi, yo olib tashlash (27-noyabrda aniqlashtirdi, pastga qarang).
- Sertifikatlar: chiroyli, qo'lda aylantirish yoqdi, lekin avtomatik animatsiya juda tez o'tib ketadi — sekinlashtirish.
- Ranglar va teksturalar: "Barcha ranglar" bosilganda katalogdagi BARCHA ranglar chiqishi kerak (hozir chiqmayapti), katalogdagi tuzilma va ketma-ketlikda (mat, yaltiroq, metallik, ...).
- Loyihalar: zo'r; real binolarni keyin yuboradi.
- Yangiliklar va maqolalar: yuborilgan maqolani qo'shish; maqola qo'shishni o'rgatish.
- Texnik markaz: O'rnatish bo'yicha qo'llanma — matnini yuboradi (27-noyabrda yubordi). Yong'in xavfsizligi hujjatlari — sertifikatlardagi yong'in xavfsizligi sertifikatiga olib borsin (hozir bosilmayapti). Yuklab olish — sertifikatlar va texnik tavsifnomalarni yuklab olish.
- Katalog tayyor bo'lgach, uni ham yuklab olishga qo'shish.
- Bo'yoq zavodi: katta aylanayotgan silindr animatsiyasi zavod rasmini to'sib qo'ygan — yaxshiroq (3D) variant; zavod haqidagi ma'lumotlarni Otabek tasdiqlaydi.
- Rang seriyalari: "RAL metallik" noto'g'ri holatda — sotuv bo'limi rahbari bilan gaplashib yuboradi.
- RAL palitrasi: g'oya zo'r, lekin fasad ko'rinishi real binoga o'xshamaydi; "Ranglar hayotda" uchun HD rasmlar yuboradi.

## Matnli xabarlar (25–27-noyabr)
- "Zamonaviy arxitekturada ACP panellarning o'rni" maqolasini Ma'lumotlar va yangiliklar bo'limiga qo'shish.
- "Nega ALSTAR" bloki — rasm o'rniga video (video hali yuborilmagan).
- "Barcha mahsulotlar" → 3 ta mahsulot + ostida katalogning "Spetsifikatsiya" sahifasi.
- Har bir mahsulotning "Batafsil" tugmasi → to'liq xarakteristika (PE / B1 / A2, EN 13501-1).
- Texnik markaz: yuklab olishda sertifikat va hujjatlar; yong'in xavfsizligi hujjatlariga yong'in sertifikatlari; sertifikatlar bo'limiga umumiy sertifikatlar; o'rnatish qo'llanmasi (rasmlar bilan bo'lsa yaxshi).
- Muddat: shu oy (noyabr) ichida.

## Holat (28-noyabr)

| Talab | Holat |
|---|---|
| "Barcha ranglar" katalogi chiqmayapti | ✅ (API'siz build'larda) Sabab: GitHub Pages build'ida API yo'q edi. Katalog PDF'idan (АКП 2026, 6–11-betlar) 48 ta rang statik katalog qilib qo'shildi, katalog tartibi va bo'limlari bilan. ⚠️ API ulangan production'da (api.alstar.uz) hali eski 41 rangli seed chiqadi — backend seed'ini yangilash yoki statik katalogni ustun qo'yish kerak. |
| "Barcha mahsulotlar" → mahsulotlar + spetsifikatsiya | ✅ `/mahsulotlar/` sahifasi |
| "Batafsil" → har bir mahsulot xarakteristikasi | ✅ `/mahsulotlar/#pe`, `#b1`, `#a2` (EN 13501-1 klasslari, qalinliklar) |
| Texnik markaz kartalari ishlamaydi | ✅ `/texnik-markaz/` sahifasi; bosh sahifadagi 5 ta karta ham ulandi |
| O'rnatish bo'yicha qo'llanma | ✅ `/texnik-markaz/ornatish-qollanmasi/` (o'zbekcha matn). Rasmlar — Otabekdan kutilmoqda |
| Yong'in xavfsizligi hujjatlari → yong'in sertifikati | ✅ FR B1 sertifikati to'g'ridan-to'g'ri ochiladi |
| Yuklab olish | ✅ Sertifikatlar (1-sahifa, JPG) + spetsifikatsiya. To'liq PDF'lar va katalog — kutilmoqda |
| Sertifikatlar animatsiyasi tez | ✅ 3,8 s → 6,5 s, o'tish sekinroq |
| Bo'yoq zavodi: silindr zavodni to'sib qo'ygan | ✅ 3D rulon + orqada zavod rasmi (dizayner bilan yana kelishiladi) |
| "Zamonaviy arxitekturada ACP" maqolasi | ✅ avvaldan bor edi |
| Maqola qo'shishni o'rgatish | ✅ `docs/maqola-qoshish.md` |
| "Nega ALSTAR" video | ⏳ video kutilmoqda |
| Loyihalar rasmlari, RAL metallik, "Ranglar hayotda" HD rasmlar, zavod matni | ⏳ Otabekdan kutilmoqda |
| Katalog PDF yuklab olishga | ⏳ katalog tugagach |

Otabekka aytish kerak:
- ALS-050 katalogda ikki marta: yaltiroq "Антрацитово-серый RAL 7016" va "Мрамор США".
- Yangi katalog kodlari 12-noyabrda yuborilgan rang fayllaridan farq qiladi: ALS-024 (Fil suyagi 1015 → Жемчужно-белый 1013), ALS-048 (Oltin metallik → Слоновая кость), ALS-051 (Kofe/eksklyuziv → Золото metallik), qora marmar (ALS-047 → ALS-052), ALS-023 (Tiffani → Светло-зелёный), ALS-019 (Pushti → Коричневый гранит), ALS-017 Bambuk katalogda yo'q. "Eksklyuziv ranglar" kartasiga katalogda rang yo'q.
- Asosiy yong'in sertifikati (FR B1) "11.03.2026 gacha" amal qilgan — yangilangan nusxasi kerak.
- Katalogdagi telefon (+998 94 669 00 06) saytdagidan (+998 77 000 87 00) farq qiladi; qo'shimcha telefon va ijtimoiy tarmoqlar hali qo'shilmagan.
