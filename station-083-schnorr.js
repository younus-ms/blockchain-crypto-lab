LAB.define({
  id: 'schnorr', num: 83, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 14c3-6 6 6 8 0s5-6 8 0"/></svg>',
  title: { ar: 'توقيع شنور: توقيعان بيتجمعوا لواحد', en: 'Schnorr: two signatures merge into one' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'وقّع بمفتاحين على نفس الرسالة، واجمع التوقيعين في توقيع واحد صالح. ده اللي بيخلي المحافظ المتعددة تشبه محفظة واحدة.', en: 'Sign the same message with two keys, then merge both signatures into one valid signature. That is what makes multisig look like a single wallet.' },
  fact: {
    ar: 'توقيع شنور خطّي: لو عندك توقيعين (R1,s1) و(R2,s2) على نفس الرسالة، مجموعهم (R1+R2, s1+s2) توقيع صالح للمفتاح المجموع. ده أساس MuSig في بيتكوين، وبيخلي تكلفة التوقيع المتعدد نفس تكلفة الفردي على السلسلة. الحساب هنا حقيقي: نقاط secp256k1 حقيقية، والتوقيع بيتحقق بمعادلة sG = R + eP. ملاحظة مهمة: التحدي e لازم يكون واحد للطرفين، فمحتاج جولة اتفاق على R قبل التوقيع — ده بالظبط اللي بيعمله MuSig.',
    en: 'A Schnorr signature is linear: given two signatures (R1,s1) and (R2,s2) on the same message, their sum (R1+R2, s1+s2) is a valid signature for the summed key. This is the basis of MuSig in Bitcoin, and it makes a multisig cost the same on-chain as a single signature. The computation here is real: actual secp256k1 points, verified with sG = R + eP.'
  },
  plain: {
    ar: [
      "توقيع شنور (BIP-340) بيختلف عن ECDSA في خاصية واحدة مهمة جدًا: الخطية. لو عندك توقيعين على نفس الرسالة، مجموعهم هو توقيع صالح للمفتاح المجموع. يعني اتنين شركاء في محفظة متعددة التوقيعات يقدروا يوقّعوا كل واحد لوحده، ويجمعوا التوقيعين في توقيع واحد، والسلسلة تشوف توقيع فردي عادي بحجم 64 بايت.",
      "تخيّلها زي ما تدمج توقيعين على شيك في توقيع واحد: البنك بيتأكد إن الشيك موقّع صح، ومش شايف إن فيه اتنين وافقوا. الموافقة حصلت، والدليل أصغر.",
      "في الشاشة حالتين: مفتاح واحد، أو مفتاحين بيتجمعوا. البرنامج بيحسب نقاط secp256k1 حقيقية، والتوقيع بيتحقق بمعادلة sG = R + eP. في حالة المفتاحين، فيه خطوة حاسمة: لازم الطرفين يتفقوا على R (مجموع النقطتين) قبل ما يحسبوا التحدي e، وإلا كل واحد هيحسب تحدّي مختلف والجمع هيفشل. ده بالظبط اللي بيحله بروتوكول MuSig بجولة إضافية. العدّاد بيوري إن حجم التوقيع 64 بايت في الحالتين، وعدد المفاتيح الظاهرة على السلسلة.",
      "الفايدة خارج الدرس إن ده بيخفي بنية المحفظة: محفظة 3 من 5 بتبان على السلسلة كأنها محفظة عادية، فبتوفر رسوم وبتقلل المعلومات المتاحة للمحللين. وده سبب تبنّي بيتكوين لشنور في تحديث Taproot."
    ],
    en: [
      "A Schnorr signature, BIP-340, differs from ECDSA in one crucial property: linearity. Given two signatures on the same message, their sum is a valid signature for the summed key. Two partners in a multisig wallet can therefore sign separately and merge their signatures into one, and the chain sees an ordinary single signature of 64 bytes.",
      "Think of merging two signatures on a cheque into one. The bank confirms the cheque is properly signed and cannot see that two people approved. The approval happened and the evidence got smaller.",
      "On screen there are two cases: one key, or two keys aggregated. The program computes real secp256k1 points and verifies with sG = R + eP. In the two-key case one step is decisive: both sides must agree on R, the sum of their points, before computing the challenge e, otherwise each computes a different challenge and the sum fails. That is precisely what the MuSig protocol solves with an extra round. The counters show the signature at 64 bytes in both cases and the number of keys visible on-chain.",
      "Beyond the lesson this hides wallet structure: a 3-of-5 wallet looks on-chain like an ordinary one, which saves fees and removes information from analysts. That is why Bitcoin adopted Schnorr in the Taproot upgrade."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> وقّع بمفتاح واحد، بعدين بمفتاحين، وقارن حجم التوقيع على السلسلة.',
    en: 'Sign with one key, then with two, and compare the on-chain signature size.'
  },
  task: { ar: 'اجمع توقيعين في توقيع واحد صالح.', en: 'Merge two signatures into one valid signature.' },
  schematic: false,
  source: { label: 'BIP-340 — Schnorr signatures for secp256k1', url: 'https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var S = B.secp;
    var n = S.N;
    var two = false;
    var mVerdict = api.metric({ label: { ar: 'التحقق', en: 'Verification' } });
    var mSize = api.metric({ label: { ar: 'حجم التوقيع', en: 'Signature size' }, unit: 'B' });
    var mKeys = api.metric({ label: { ar: 'مفاتيح ظاهرة', en: 'Visible keys' } });

    api.ui.toggle(api.panel, { label: { ar: 'التوقيع المشترك', en: 'Aggregate signature' }, value: false, onLabel: { ar: 'مفتاحين', en: 'two keys' }, offLabel: { ar: 'مفتاح واحد', en: 'one key' }, onchange: function (v) { two = v; run(); } });

    var x1 = 0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdefn;
    var x2 = 0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321n;
    var msg = 'pay 1 BTC to bc1qexample';

    function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
    function G() { return { x: S.Gx, y: S.Gy }; }
    function bytesToBig(b) { return S.bytesToBig(b); }
    function bigToBytes(v) { return S.bigToBytes(v, 32); }

    // التحدي e بيتحسب من R (أو من مجموع R في الحالة المجمّعة)
    function challenge(R) {
      return bytesToBig(B.sha256(B.concat(B.utf8(msg), bigToBytes(R.x), bigToBytes(R.y)))) % n;
    }
    function signWith(x, k, e) { return mod(k + e * x, n); }
    function verify(P, R, sig) {
      var e = challenge(R);
      var left = S.pointMul(sig, G());
      var right = S.pointAdd(R, S.pointMul(e, P));
      return left.x === right.x && left.y === right.y;
    }

    function run() {
      var P1 = S.pointMul(x1, G());
      var R1 = S.pointMul(11111n, G());
      var ok = false;
      if (!two) {
        var e1 = challenge(R1);
        var s1 = signWith(x1, 11111n, e1);
        ok = verify(P1, R1, s1);
        mSize.set('64');
        mKeys.set('1');
      } else {
        // مفتاحين: نتفق على R = R1 + R2 الأول، وبعدين نفس التحدي للطرفين
        var P2 = S.pointMul(x2, G());
        var Psum = S.pointAdd(P1, P2);
        var R2 = S.pointMul(22222n, G());
        var Rsum = S.pointAdd(R1, R2);
        var e = challenge(Rsum);
        var sa = signWith(x1, 11111n, e);
        var sb = signWith(x2, 22222n, e);
        var sSum = mod(sa + sb, n);
        ok = verify(Psum, Rsum, sSum);
        mSize.set('64');
        mKeys.set('2');
      }
      mVerdict.set(ok ? api.t('صحيح', 'valid') : api.t('مرفوض', 'invalid'));
      draw(ok);
    }

    function draw(ok) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(two ? api.t('توقيع مجمّع: مفتاحين، توقيع واحد', 'Aggregate: two keys, one signature') : api.t('توقيع فردي', 'Single signature'), padX, 24);
      var rows = two
        ? [
          [api.t('مفتاح 1 + مفتاح 2', 'key 1 + key 2'), api.t('مفتاح واحد على السلسلة', 'one key on-chain')],
          [api.t('توقيع 1 (64 بايت)', 'signature 1 (64 B)'), api.t('منفصل', 'separate')],
          [api.t('توقيع 2 (64 بايت)', 'signature 2 (64 B)'), api.t('منفصل', 'separate')],
          [api.t('المجموع', 'merged'), api.t('64 بايت بس', 'just 64 B')]
        ]
        : [
          [api.t('مفتاح 1', 'key 1'), api.t('مفتاح واحد', 'one key')],
          [api.t('توقيع (64 بايت)', 'signature (64 B)'), api.t('عادي', 'plain')]
        ];
      rows.forEach(function (r, i) {
        var y = 44 + i * 34;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 28);
        ctx.strokeStyle = i === rows.length - 1 ? 'rgba(91,217,122,0.55)' : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 28);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 18);
        ctx.fillStyle = i === rows.length - 1 ? '#9be8b4' : 'rgba(255,206,120,0.9)';
        ctx.fillText(r[1], padX + 300, y + 18);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('التحقق: sG = R + eP — والخطية هي اللي بتسمح بالجمع.', 'Verification: sG = R + eP — and linearity is what allows the merge.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> شنور بيخلي التوقيع المتعدد يبان كتوقيع فردي: نفس الحجم، نفس التكلفة، خصوصية أعلى.',
      '<b>Takeaway:</b> Schnorr makes a multisig look like a single signature: same size, same cost, better privacy.'));
    run();
    st.onDraw(function () { run(); });
  }
});
