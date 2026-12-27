LAB.define({
  id: 'nonce-reuse', num: 40, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12a7 7 0 1 1 3 5.7"/><path d="M3 20l4-3-3-4"/></svg>',
  title: { ar: 'إعادة استخدام الـnonce: المفتاح بيتكشف', en: 'Nonce reuse: the private key falls out' },
  subtitle: { ar: 'الثغرات', en: 'Vulnerabilities' },
  card: { ar: 'وقّع رسالتين بنفس الـk وشوف المفتاح الخاص بيتحسب من التوقيعين في سطرين.', en: 'Sign two messages with the same k and watch the private key fall out of the two signatures.' },
  fact: {
    ar: 'في ECDSA التوقيع = (r, s) حيث r من نقطة k×G وs = k⁻¹(z + r·d). لو نفس k استُخدم لرسالتين مختلفتين، فـr هيكون واحد، ومن معادلتين نقدر نحل لـk ثم لـd: k = (z₁ − z₂)/(s₁ − s₂)، وd = (s₁·k − z₁)/r. ده مش هجوم نظري: ثغرة سوني PlayStation 3 كانت بسبب k ثابت. الحساب هنا حقيقي على secp256k1.',
    en: 'In ECDSA a signature is (r, s) with r from the point k×G and s = k⁻¹(z + r·d). If the same k is used for two different messages, r repeats, and two equations solve for k and then d: k = (z₁ − z₂)/(s₁ − s₂) and d = (s₁·k − z₁)/r. This is not theoretical: the Sony PlayStation 3 failure was a fixed k. The computation here is real secp256k1.'
  },
  plain: {
    ar: [
      "في ECDSA، التوقيع مش مجرد رقم محسوب من المفتاح: جواه قيمة عشوائية اسمها k (أو nonce التوقيع) بتستخدم مرة واحدة. لو نفس k استُخدم في توقيعين لرسالتين مختلفتين، بيحصل حاجتين: قيمة r بتطلع واحدة في التوقيعين (لأنها محسوبة من نفس النقطة)، وساعتها معادلتين بمجهولين كفاية لحل المفتاح الخاص بالكامل. الحساب ده بسيط: k = (z₁ − z₂) ÷ (s₁ − s₂)، وبعدها d = (s₁·k − z₁) ÷ r.",
      "تخيّلها زي ما تستخدم نفس ورقة الشيفرة (one-time pad) مرتين: طرح الرسالتين المشفّرتين من بعض بيلغي الشيفرة ويطلّع الفرق بين النصين، والورقة ما بقتش سر. الورقة كانت آمنة لأنها «مرة واحدة»، وأول ما تتكرر بتبقى مكشوفة.",
      "في الشاشة رسالتين مختلفتين، والبرنامج بيوقّعهم بنفس k عمدًا (دي المحاكاة التعليمية، وده بالظبط الغلط اللي بيتجنبه RFC 6979). شوف إن r₁ = r₂ في السطور اللي فوق، وبعدها السطرين اللي تحت بيحسبوا k المستخرج والمفتاح المستخرج من المعادلتين. العدّاد الأخير بيقارن المفتاح المستخرج بالأصلي، وبيطلع «نعم». ده مش هجوم نظري: ثغرة سوني PlayStation 3 كانت بسبب k ثابت، وسرّقت مفاتيح توقيع.",
      "الفايدة خارج الدرس إن أي نظام توقيع لازم يضمن إن الـnonce عشوائي وفريد لكل توقيع. عشان كده المحافظ الحديثة بتستخدم k حتمي محسوب من الرسالة والمفتاح (RFC 6979)، فمفيش اعتماد على مولد أرقام عشوائية ممكن يغلط."
    ],
    en: [
      "In ECDSA a signature is not just a number computed from the key: it contains a random value called k, the signing nonce, meant to be used once. If the same k signs two different messages, two things follow: r comes out identical in both signatures, because it is computed from the same point, and two equations with two unknowns are then enough to solve the private key outright. The arithmetic is short: k = (z₁ − z₂) ÷ (s₁ − s₂), then d = (s₁·k − z₁) ÷ r.",
      "Think of using the same one-time pad twice. Subtracting the two ciphertexts cancels the pad and leaves the difference between the plaintexts, and the pad is no longer secret. It was safe precisely because it was used once, and reuse exposes it.",
      "On screen there are two different messages, and the program deliberately signs both with the same k, the exact mistake RFC 6979 exists to prevent. Notice that r₁ equals r₂ in the upper lines, and the two lower lines compute the recovered k and the recovered key from the two equations. The final counter compares the recovered key with the original and reads yes. This is not theoretical: the Sony PlayStation 3 failure came from a fixed k, and signing keys were extracted.",
      "Beyond the lesson, any signing system must guarantee that the nonce is random and unique per signature. Modern wallets therefore use a deterministic k derived from the message and the key under RFC 6979, so nothing depends on a random number generator that might misbehave."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اضغط «وقّع بنفس k» مرتين وشوف المفتاح المستخرج = المفتاح الأصلي بالظبط.',
    en: '<b>Try this:</b> sign twice with the same k and see the recovered key equal the original exactly.'
  },
  schematic: false,
  source: { label: 'RFC 6979 §1 — the k-reuse failure mode (motivation for deterministic nonces)', url: 'https://www.rfc-editor.org/rfc/rfc6979' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var priv = BigInt('0x' + B.bytesToHex(B.sha256('nonce reuse demo')));
    var k = BigInt('0x' + B.bytesToHex(B.sha256('bad k')));
    var msg1 = 'transfer 1 coin', msg2 = 'transfer 100 coins';
    var mK = api.metric({ label: { ar: 'k المستخرج', en: 'Recovered k' } });
    var mD = api.metric({ label: { ar: 'المفتاح المستخرج', en: 'Recovered key' } });
    var mMatch = api.metric({ label: { ar: 'مطابق؟', en: 'Matches?' } });

    function signWithK(z, kk) {
      var N = B.secp.N;
      var R = B.secp.pointMul(kk, { x: B.secp.Gx, y: B.secp.Gy });
      var r = B.secp.mod(R.x, N);
      var s = B.secp.mod(B.secp.inv(kk, N) * (z + r * priv), N);
      return { r: r, s: s };
    }

    function render() {
      var z1 = B.secp.bytesToBig(B.sha256(B.utf8(msg1)));
      var z2 = B.secp.bytesToBig(B.sha256(B.utf8(msg2)));
      var s1 = signWithK(z1, k), s2 = signWithK(z2, k);
      var N = B.secp.N;
      // k = (z1 - z2) / (s1 - s2)
      var kRec = B.secp.mod((z1 - z2) * B.secp.inv(B.secp.mod(s1.s - s2.s, N), N), N);
      var dRec = B.secp.mod((s1.s * kRec - z1) * B.secp.inv(s1.r, N), N);
      mK.set(kRec.toString(16).slice(0, 10) + '…');
      mD.set(dRec.toString(16).slice(0, 10) + '…');
      var match = dRec === priv;
      mMatch.set(match ? api.t('نعم', 'yes') : api.t('لا', 'no'));
      mMatch.tone(match ? '#5bd97a' : '#ef6472');

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      ctx.textAlign = 'left';
      var rows = [
        [api.t('الرسالة 1', 'message 1'), msg1, '#37d6c2'],
        ['r₁ (نفس القيمة)', s1.r.toString(16).slice(0, 20) + '…', '#f7b23f'],
        [api.t('الرسالة 2', 'message 2'), msg2, '#37d6c2'],
        ['r₂ (نفس القيمة)', s2.r.toString(16).slice(0, 20) + '…', '#f7b23f'],
        ['k = (z₁−z₂)/(s₁−s₂)', kRec.toString(16).slice(0, 20) + '…', '#9a8cf8'],
        ['d = (s₁·k−z₁)/r', dRec.toString(16).slice(0, 20) + '…', match ? '#5bd97a' : '#ef6472']
      ];
      rows.forEach(function (r, i) {
        var y = 30 + i * 30;
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], padX, y);
        ctx.textAlign = 'right';
        ctx.font = '600 10.5px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = r[2];
        ctx.fillText(r[1], w - padX, y);
        ctx.textAlign = 'left';
      });
      ctx.textAlign = 'center';
      ctx.font = '700 13px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = match ? '#5bd97a' : '#ef6472';
      ctx.fillText(match ? api.t('المفتاح الخاص الأصلي اتكشف بالكامل', 'the original private key is fully recovered') : api.t('لم يتطابق', 'no match'), w / 2, h - 20);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الـk في ECDSA لازم يكون عشوائي وفريد لكل توقيع. أي تكرار بيسلّم المفتاح كله — عشان كده RFC 6979 بيشتق k حتميًا من الرسالة والمفتاح.',
      '<b>Takeaway:</b> ECDSA\'s k must be random and unique per signature. Any repeat hands over the whole key, which is why RFC 6979 derives k deterministically from message and key.'));

    render();
    st.onDraw(function () { render(); });
  }
});
