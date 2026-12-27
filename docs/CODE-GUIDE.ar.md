# دليل الكود (عربي)

## الفكرة

المشروع ملف HTML واحد بينتج من مصدر مقسّم: قالب + تنسيق + مكتبتين + 100 ملف محطة + سكربت بناء. مفيش أي مكتبة خارجية ومفيش طلبات شبكة: كل شيء بيتنفّذ في المتصفح.

## الملفات

| ملف | الدور |
|---|---|
| `template.html` | الهيكل، وفيه 4 مواضع استبدال: `/*STYLES*/` و`/*CRYPTO*/` و`/*EVM*/` و`/*CORE*/` و`/*STATIONS*/` |
| `styles.css` | اللوحة اللونية (داكنة بلمسة نحاسية/خضراء) وتنسيق اللوحة والمكوّنات |
| `core.js` | التوجيه بالـ hash، اللغة عربي/إنجليزي، المكوّنات (منزلق، أزرار، مفتاح، حقل نص)، بطاقات الأرقام، ولوحة الرسم |
| `crypto.js` | التشفير: SHA-256/512، HMAC، Keccak-256، RIPEMD-160، secp256k1 + ECDSA/RFC 6979، Base58Check، Bech32، BIP39، BIP32، RLP، EIP-55 |
| `evm.js` | مفسّر EVM بـ BigInt: جدول غاز، ذاكرة، تخزين مع net metering، CALL/DELEGATECALL/STATICCALL، قاعدة 63/64، LOG، REVERT، ومُجمّع بلِيبلات |
| `station-NNN-*.js` | محطة واحدة في كل ملف |
| `build.mjs` | يقرأ كل الملفات ويكتب `Blockchain-Crypto-Lab.html` |
| `test/*.mjs` | متجهات اختبار للمكتبتين |

## إزاي تضيف محطة

1. اعمل ملف `station-101-اسم.js`.
2. نادِّ `LAB.define({...})` وفيه: `id`, `num`, `category` (واحدة من: `foundations`, `consensus`, `tx`, `evm`, `scaling`, `economics`), `icon` (SVG صغير), `title`, `subtitle`, `card`, `fact`, `tryThis`, `task`, `source`, و`init`.
3. في `init(api)`:
   - `var st = api.stage({ ratio: 0.44 })` للوحة الرسم.
   - `api.metric({label})` لبطاقة رقم، و`api.goal(label)` لصندوق الهدف.
   - `api.ui.slider/toggle/segmented/button/text` للتحكم، مع `label: {ar, en}`.
   - `api.t('عربي', 'English')` لأي نص.
   - `api.setTakeaway(...)` للخلاصة.
   - **لازم** `st.onDraw(function () { draw(); })` في الآخر، وإلا اللوحة بتتمسح عند تغيير حجم النافذة.
4. `node build.mjs` وشوف المحطة في المتصفح.

## الرسم

- `st.ctx`, `st.w`, `st.h` للرسم المباشر على canvas.
- `window.LAB.plot(ctx, {x,y,w,h,xmin,xmax,ymin,ymax})` بيرجّع `X(v)` و`Y(v)` مع محاور وشبكة.
- `window.LAB.curve(ctx, P, f, color, width)` بيرسم منحنى من دالة.
- للنصوص اللاتينية/الكود جوه واجهة عربية: `ctx.save(); ctx.direction = 'ltr'; ... ctx.restore();` وإلا النص بيتقلب.

## المكتبات

- `window.BCL` للتشفير والـ EVM (مثال: `BCL.sha256hex(BCL.utf8('x'))`، `BCL.secp.sign(priv, hash32)`, `BCL.EVM.run({code, gas, storage})`).
- `window.LAB` للواجهة والرسم (مش `BCL`) — خلطهم بيكسر المحطة.

## الاختبارات

```
node test/crypto.test.mjs   # 29 متجه: NIST SHA، Keccak، RIPEMD، BIP39/32، RLP، عناوين
node test/evm.test.mjs      # 19 اختبار: غاز، ذاكرة، SSTORE، CALL/DELEGATECALL، إعادة دخول
```

## قواعد الكتابة

- عربي مصري في الشرح، وإنجليزي في النسخة التانية، ونفس المعنى في الاتنين.
- كل رقم معروض محسوب من الكود. أي رقم سوق أو سعر يدخل من المستخدم في منزلق، ويتقال إنه مدخل.
- اللي مبسّط بيتقال صريح في الشاشة وفي `SOURCES.md`.
- ممنوع شرطات طويلة (em dash) في النصوص.
