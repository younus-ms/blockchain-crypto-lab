# مختبر البلوك تشين والعملات الرقمية — Blockchain & Crypto Lab

مختبر تفاعلي فيه **100 محطة** عن البلوكتشين والعملات الرقمية: من الهاش والتعدين، للإجماع والإقراض والرول أب، لحد الخصوصية والتهديد الكمومي. كل محطة حاجة بتعملها بإيدك، مش صفحة تقراها.

An interactive lab with **100 stations** on blockchains and cryptocurrencies: from hashing and mining, through consensus, lending and rollups, to privacy and the quantum threat. Every station is something you do, not a page you read.

![الصفحة الرئيسية](docs/img/home.png)

## التشغيل / Running

مفيش تثبيت ومفيش إنترنت: افتح `Blockchain-Crypto-Lab.html` في أي متصفح حديث. ملف واحد مستقل.

No install and no network: open `Blockchain-Crypto-Lab.html` in any modern browser. One self-contained file.

- عربي/إنجليزي: زر اللغة فوق على اليمين، والاختيار بيتحفظ على جهازك.
- التنقّل: `#/s7` في العنوان يفتح المحطة 7، وزرار «كل المحطات» بيرجّعك للفهرس.
- Arabic/English: the language switch at the top right, and the choice is saved on your device.
- Routing: `#/s7` opens station 7, and the "all stations" button returns to the index.

![محطة التعدين](docs/img/station-07.png)

## إيه اللي حقيقي

المكتبات مكتوبة من الصفر في المتصفح، ومتحققة بمتجهات اختبار:

- `crypto.js`: SHA-256 وSHA-512، HMAC، Keccak-256، RIPEMD-160، secp256k1 مع ECDSA وRFC 6979، Base58Check، Bech32، BIP39، BIP32، RLP، EIP-55.
- `evm.js`: مفسّر EVM بـ BigInt مع جدول غاز، توسيع ذاكرة، SSTORE net metering، CALL/DELEGATECALL/STATICCALL، قاعدة 63/64، LOG، REVERT، ومُجمّع.
- `test/`: 29 متجه تشفير و19 اختبار EVM (فيهم استغلال إعادة دخول شغّال فعليًا).

The libraries are written from scratch in the browser and checked against test vectors. See `SOURCES.md` for what is real and what is simplified, station by station.

## شرح مبسط / Plain explanation

كل محطة فيها قسم مطوي تحت سطر الفكرة اسمه «شرح مبسط». تلات أو أربعة فقرات بالعربي المصري: الفكرة وكل مصطلح متفسّر في نفس الجملة، تشبيه واحد خاص بالمحطة، فقرة بتتبع أرقام الشاشة من معادلة المحطة نفسها، وسطر أخير ليه ده مهم خارج الدرس. القسم مقفول عند التحميل وبيتفتح بضغطة، وموجود في النسختين.

Every station has a collapsed section under its idea line, «شرح مبسط» in Arabic and "Plain explanation" in English. Three or four short paragraphs: the idea with every technical term explained in the same sentence, one analogy written for that station, a paragraph tracing the on-screen numbers back to the station's own formula, and a closing line on why it matters. Closed on load, opens in one click, in both languages; the English version is a full explanation, not a shortened translation.

## بنية المشروع / Project layout

```
template.html          قالب الصفحة (4 مواضع استبدال)
styles.css             التنسيق واللوحة اللونية
core.js                التوجيه، اللغة، المكوّنات، لوحة الرسم
crypto.js              مكتبة التشفير
evm.js                 مفسّر EVM
station-NNN-*.js       محطة لكل ملف (100 ملف)
build.mjs              يبني ملف HTML واحد
test/                  متجهات الاختبار
docs/                  دليل الكود، حالة المشروع، الصور
```

## البناء / Build

```
node build.mjs                 # ينتج Blockchain-Crypto-Lab.html
node test/crypto.test.mjs      # 29 متجه
node test/evm.test.mjs         # 19 اختبار
```

## المحطات / Stations

| # | المحطة | # | المحطة |
|---|---|---|---|
| 1 | SHA-256 | 51 | بدل ERC-20 وسباق الموافقة |
| 2 | سلسلة الهاش | 52 | ملكية ERC-721 |
| 3 | شجرة ميركل | 53 | كسور التوكن |
| 4 | حجم إثبات ميركل | 54 | البورصة التلقائية x×y=k |
| 5 | رأس البلوك | 55 | الخسارة غير الدائمة |
| 6 | التحقق من بلوك | 56 | عامل الصحة والتصفية |
| 7 | التعدين | 57 | قرض وميض وتحريك السعر |
| 8 | الصعوبة | 58 | الأوراكل |
| 9 | الشقوق | 59 | العملة المستقرة |
| 10 | التنصيف | 60 | الحوكمة بقرض وميض |
| 11 | هجوم 51% | 61 | ساندويتش MEV |
| 12 | اختيار المدقق | 62 | كلفة بيانات الرول أب |
| 13 | التغريم | 63 | نافذة الاعتراض |
| 14 | النهائية | 64 | إثبات المعرفة الصفرية |
| 15 | طاقة إثبات الشغل | 65 | جذر الحالة |
| 16 | أجهزة التعدين | 66 | إعادة تشغيل الكوبري |
| 17 | تكلفة الهجوم | 67 | كوبري متعدد التوقيعات |
| 18 | الهجوم بعيد المدى | 68 | قناة دفع |
| 19 | الأعمام | 69 | توجيه HTLC |
| 20 | الانتشار | 70 | برج المراقبة |
| 21 | UTXO | 71 | PBFT |
| 22 | اختيار العملات | 72 | Tendermint |
| 23 | nonce الحساب | 73 | انقسام الشبكة |
| 24 | ترميز المعاملة | 74 | عزل العقدة |
| 25 | ECDSA | 75 | مقاومة سايبيل |
| 26 | قابلية التغيير | 76 | إثبات دفع خفيف |
| 27 | SegWit | 77 | مزامنة عقدة |
| 28 | mempool | 78 | نمو الحالة |
| 29 | RBF | 79 | تجميع العناوين |
| 30 | تقدير الرسوم | 80 | CoinJoin |
| 31 | نقاط المنحنى | 81 | توقيع حلقي |
| 32 | BIP39 | 82 | التزام بيدرسن |
| 33 | BIP32 | 83 | شنور |
| 34 | عنوان إيثيريوم | 84 | إثبات المدى |
| 35 | عنوان بيتكوين | 85 | النوليفاير |
| 36 | Bech32 | 86 | SNARK مقابل STARK |
| 37 | عناوين مخصصة | 87 | خوارزمية شور |
| 38 | مفاتيح ضعيفة | 88 | نص البتات |
| 39 | توقيع متعدد | 89 | التأكيدات |
| 40 | إعادة استخدام nonce | 90 | المراقبة |
| 41 | مكدس EVM | 91 | تسميم العناوين |
| 42 | الغاز | 92 | عقد فخ |
| 43 | التخزين | 93 | ساحب الموافقات |
| 44 | الذاكرة | 94 | خنق الغاز |
| 45 | ABI | 95 | تكلفة الهجمات |
| 46 | عنوان العقد | 96 | الإصدار |
| 47 | أنواع النداء | 97 | الترايلما |
| 48 | إعادة الدخول | 98 | خزنة 2 من 3 |
| 49 | الطفح | 99 | النشر |
| 50 | tx.origin | 100 | الكابستون |

## الترخيص / License

خاص. الاستخدام الشخصي لصاحب المستودع.

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `Blockchain-Crypto-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
