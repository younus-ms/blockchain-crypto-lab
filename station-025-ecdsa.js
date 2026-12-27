LAB.define({
  id: 'ecdsa', num: 25, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c2-6 6-9 8-9s6 3 8 9"/><path d="M9 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0z"/></svg>',
  title: { ar: 'التوقيع: إثبات بدون كشف المفتاح', en: 'Signatures: proof without revealing the key' },
  subtitle: { ar: 'التوقيعات', en: 'Signatures' },
  card: { ar: 'وقّع رسالة بمفتاح secp256k1 حقيقي، بعدين عدّل الرسالة وشوف التحقق بيفشل.', en: 'Sign a message with a real secp256k1 key, then edit the message and watch verification fail.' },
  fact: {
    ar: 'التوقيع في البيتكوين وإيثريوم هو ECDSA على منحنى secp256k1. المفتاح الخاص رقم سري، والمفتاح العام نقطة على المنحنى، والتوقيع (r, s) بيثبت إن اللي وقّع عنده المفتاح الخاص من غير ما يكشفه. التحقق بيستخدم معادلة رياضية على النقطة العامة — مفيش «فك تشفير» للمفتاح. الحساب هنا حقيقي: توقيع ECDSA بـRFC 6979 (حتمي) وتحقق فعلي.',
    en: 'Bitcoin and Ethereum signatures are ECDSA over secp256k1. The private key is a secret number, the public key a point on the curve, and the signature (r, s) proves the signer holds the private key without revealing it. Verification runs a curve equation against the public point; the key is never "decrypted". The computation here is real: ECDSA signing with deterministic RFC 6979 nonces and real verification.'
  },
  plain: {
    ar: [
      "التوقيع الرقمي هو الطريقة اللي بتثبت بيها إنك صاحب الحساب من غير ما تبعت كلمة السر. في البيتكوين وإيثريوم التوقيع اسمه ECDSA وبيشتغل على منحنى رياضي اسمه secp256k1: المفتاح الخاص رقم سري كبير، والمفتاح العام نقطة على المنحنى محسوبة منه، والعلاقة بينهم في اتجاه واحد بس — من الخاص للعام سهل، ومن العام للخاص مستحيل عمليًا. التوقيع بيتحسب من المفتاح الخاص وهاش الرسالة، وبيطلع رقمين (r وs).",
      "تخيّلها زي ختم شمع على ظرف مغلق: الختم بيثبت إن الظرف خرج من صاحب الختم، من غير ما حد يشوف شكل الختم الأصلي ولا يقدر يقلّده. اللي بيفتح الظرف بيتأكد إن الشمع مطابق، وبس.",
      "في الشاشة: مفتاح خاص ثابت (بصمة نص)، وبتحرّك الرسالة. البرنامج بيحسب هاش الرسالة بـSHA-256، بعدين بيوقّع بـRFC 6979 — يعني الـnonce العشوائي اللي جوه التوقيع بيتولّد من الرسالة والمفتاح نفسه، فالتوقيع لنفس الرسالة بيطلع نفسه كل مرة، وده أأمن من الاعتماد على مولد أرقام عشوائية ضعيف. العدّادات بتعرض أول خانات r وs، والتحقق بيشتغل بمعادلة على المنحنى. غيّر حرف واحد في الرسالة: الهاش بيتغيّر، والتوقيع القديم ما بقاش يطابق، والتحقق بيقول «غير صالح» — والمفتاح نفسه ما اتغيّرش.",
      "الفايدة خارج الدرس إن ده أساس الملكية في العملات الرقمية: مفيش حساب عند شركة، فيه مفتاح. اللي معاه المفتاح الخاص هو المالك، ومفيش «استرجاع حساب» — وده سبب إن فقدان المفتاح خسارة نهائية، وسرقة المفتاح سرقة نهائية."
    ],
    en: [
      "A digital signature is how you prove you own an account without sending a password. In Bitcoin and Ethereum the signature is ECDSA over a mathematical curve called secp256k1. The private key is a large secret number, the public key is a point on the curve computed from it, and the relation runs one way only: private to public is easy, public to private is practically impossible. The signature is computed from the private key and the message digest, and it comes out as two numbers, r and s.",
      "Think of a wax seal on a closed envelope. The seal proves the envelope left the person who owns the seal, without anyone seeing the original seal or being able to copy it. Whoever opens the envelope checks that the wax matches, and that is all.",
      "On screen there is a fixed private key, derived from a piece of text, and you edit the message. The program hashes the message with SHA-256 and signs with RFC 6979, which means the random value inside the signature is derived from the message and key themselves, so signing the same message twice gives the identical signature and nothing depends on a weak random generator. The counters show the first characters of r and s, and verification runs a curve equation. Change one letter of the message and the digest moves, the old signature no longer matches, verification reports invalid, and the key itself is untouched.",
      "Outside the classroom this is the foundation of ownership in cryptocurrency. There is no account at a company, there is a key. Whoever holds the private key owns the coins, and there is no account recovery, which is why losing the key is a permanent loss and stealing it is a permanent theft."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حرف واحد في الرسالة: التحقق بيرفض. المفتاح نفسه ما اتغيّرش.',
    en: '<b>Try this:</b> change one character of the message: verification rejects. The key itself did not change.'
  },
  schematic: false,
  source: { label: 'SEC 1 v2 — Elliptic Curve Cryptography (ECDSA)', url: 'https://www.secg.org/sec1-v2.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var B = window.BCL;
    var priv = B.bytesToHex(B.sha256('demo private key seed'));
    var msg = 'pay Ali 10 coins';
    var mR = api.metric({ label: { ar: 'r', en: 'r' } });
    var mS = api.metric({ label: { ar: 's', en: 's' } });
    var mV = api.metric({ label: { ar: 'التحقق', en: 'Verification' } });

    api.ui.text(api.panel, { label: { ar: 'الرسالة', en: 'Message' }, value: msg, maxLength: 40,
      oninput: function (v) { msg = v; render(); } });
    api.ui.button(api.panel, { label: { ar: 'مفتاح جديد', en: 'New key' }, onclick: function () {
      priv = B.bytesToHex(B.sha256('seed ' + Math.random()));
      render();
    } });

    function render() {
      var hash = B.sha256(B.utf8(msg));
      var sig = B.secp.sign(priv, hash);
      var ok = B.secp.verify(B.secp.pubCompressed(priv), hash, sig);
      mR.set(sig.rHex.slice(0, 12) + '…');
      mS.set(sig.sHex.slice(0, 12) + '…');
      mV.set(ok ? api.t('صالح', 'valid') : api.t('غير صالح', 'invalid'));
      mV.tone(ok ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      var rows = [
        [api.t('المفتاح الخاص (سري)', 'private key (secret)'), priv.slice(0, 24) + '…', '#ef6472'],
        [api.t('المفتاح العام (مضغوط)', 'public key (compressed)'), B.bytesToHex(B.secp.pubCompressed(priv)).slice(0, 24) + '…', '#37d6c2'],
        [api.t('هاش الرسالة (SHA-256)', 'message hash (SHA-256)'), B.bytesToHex(hash).slice(0, 24) + '…', '#9a8cf8'],
        [api.t('التوقيع r', 'signature r'), sig.rHex.slice(0, 24) + '…', '#f7b23f'],
        [api.t('التوقيع s', 'signature s'), sig.sHex.slice(0, 24) + '…', '#f7b23f']
      ];
      rows.forEach(function (r, i) {
        var y = 30 + i * 30;
        ctx.textAlign = 'left';
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], padX, y);
        ctx.textAlign = 'right';
        ctx.font = '600 10px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText(r[1], w - padX, y);
      });
      ctx.textAlign = 'center';
      ctx.font = '700 14px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = ok ? '#5bd97a' : '#ef6472';
      ctx.fillText(ok ? api.t('التوقيع صالح للرسالة دي بالظبط', 'signature valid for exactly this message') : api.t('التوقيع لا يطابق الرسالة', 'signature does not match the message'), w / 2, h - 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التوقيع بيربط رسالة محددة بمفتاح محدد. تغيير أي حرف يبطل التوقيع، ومش ممكن تستخرج المفتاح الخاص منه.',
      '<b>Takeaway:</b> A signature binds one exact message to one key. Change a character and it is void, and the private key cannot be recovered from it.'));

    render();
    st.onDraw(function () { render(); });
  }
});
