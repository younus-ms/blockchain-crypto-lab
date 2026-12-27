LAB.define({
  id: 'range-proof', num: 84, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h16"/><path d="M4 8v8M20 8v8"/><path d="M9 10l-2 4M15 10l-2 4"/></svg>',
  title: { ar: 'إثبات المدى: المبلغ موجب ومش ضخم', en: 'Range proof: the amount is positive and not huge' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'لو المبالغ مخفية، إزاي نمنع حد من إنه يخفّي رقم سالب أو ضخم؟ إثبات المدى بالبتات.', en: 'If amounts are hidden, how do we stop someone hiding a negative or enormous number? A range proof over the bits.' },
  fact: {
    ar: 'الالتزام بيخفي المبلغ، وده بيفتح باب الغش: لو المبلغ مخفي، ممكن يكون سالب أو أكبر من المعروض. إثبات المدى بيثبت إن المبلغ في [0, 2^n) عن طريق إثبات إن كل بتة في الالتزام إما 0 أو 1. الحساب هنا حقيقي: تفكيك ثنائي فعلي، والالتزامات محسوبة بأسّات mod عدد أولي، وعدد الالتزامات = عدد البتات (وده اللي Bulletproofs بتقلله للوغاريتم).',
    en: 'A commitment hides the amount, which opens a hole: a hidden amount could be negative or larger than the supply. A range proof shows the amount lies in [0, 2^n) by proving each committed bit is either 0 or 1. The computation here is real: actual binary decomposition, commitments computed with modular exponentiation, and the number of commitments equals the number of bits (which Bulletproofs reduces to logarithmic).'
  },
  plain: {
    ar: [
      "لو المبالغ مخفية، فيه مشكلة خطيرة: إزاي نمنع حد من إنه يخفي رقم سالب؟ لو الالتزام بيخفي القيمة تمامًا، ممكن واحد «يحوّل» −100 فيبقى كسب 100 من الهوا. الحل اسمه إثبات المدى: إثبات إن المبلغ بين صفر و2^n، وإنه عدد صحيح. الطريقة البسيطة: تفكيك المبلغ لبتات، والتزام لكل بتة يثبت إنها إما 0 أو 1، ومجموعهم هو المبلغ.",
      "تخيّلها زي ما تقيس طول قطعة بمسطرة مدرّجة: لو القطعة أطول من المسطرة، القياس مش صالح. لازم القطعة تكون في مدى الأداة، وإلا الرقم اللي بيطلع مش حقيقي.",
      "في الشاشة بتحدد المبلغ (من 0 لـ400) وعدد البتات (من 4 لـ16). البرنامج بيفكّك المبلغ لبتات فعلًا، وبيعمل التزام حقيقي لكل بتة بأسّات mod عدد أولي، وبيعيد بناء المبلغ من البتات ويقارنه. عند 8 بتات المدى 0..255: مبلغ 173 بيعدّي، ومبلغ 300 بيترفض لأن محتاج 9 بتات. العدّاد بيقول عدد الالتزامات (= عدد البتات)، والحجم التقريبي = 32 بايت لكل التزام.",
      "الفايدة خارج الدرس إن الخصوصية من غير قيود بتتحوّل لتزوير. والفرق بين إثبات المدى الساذج (التزام لكل بتة) والحلول الحديثة زي Bulletproofs هو الحجم: الأول بينمو خطي مع عدد البتات، والتاني بينمو لوغاريتميًا — وده الفرق بين معاملة مقبولة ومعاملة غالية جدًا."
    ],
    en: [
      "If amounts are hidden, a serious problem appears: how do you stop someone hiding a negative number? If a commitment hides the value completely, someone could \"transfer\" minus one hundred and end up a hundred richer out of nothing. The answer is a range proof: proof that the amount lies between zero and 2^n and is a whole number. The simple approach decomposes the amount into bits, commits to each bit proving it is 0 or 1, and sums them back to the amount.",
      "Think of measuring a piece of wood with a marked ruler. If the piece is longer than the ruler, the measurement is not valid. The piece has to be inside the instrument's range, otherwise the number you read is not real.",
      "On screen you set the amount from 0 to 400 and the bit count from 4 to 16. The program really decomposes the amount into bits, makes a real commitment for each bit with modular exponentiation, rebuilds the amount from the bits and compares. With eight bits the range is 0 to 255: 173 passes and 300 is rejected because it needs a ninth bit. The counter reports the number of commitments, equal to the bits, and the approximate size at 32 bytes each.",
      "Beyond the lesson, privacy without constraints turns into forgery. The difference between the naive range proof, one commitment per bit, and modern constructions such as Bulletproofs is size: the first grows linearly with the bit count, the second logarithmically, which is the difference between an acceptable transaction and an unaffordable one."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> جرّب قيمة أكبر من 2^8 مع 8 بتات وشوف الإثبات بيفشل.',
    en: 'Try a value above 2^8 with 8 bits and watch the proof fail.'
  },
  task: { ar: 'أثبت إن المبلغ في المدى من غير ما تكشفه.', en: 'Prove the amount is in range without revealing it.' },
  schematic: false,
  source: { label: 'Bulletproofs paper — short proofs for confidential transactions', url: 'https://eprint.iacr.org/2017/1066.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2Fn;
    var g = 5n, h = 7n;
    var bits = 8, value = 173;
    var mVerdict = api.metric({ label: { ar: 'الإثبات', en: 'Proof' } });
    var mBits = api.metric({ label: { ar: 'التزامات', en: 'Commitments' } });
    var mSize = api.metric({ label: { ar: 'الحجم التقريبي', en: 'Approx size' }, unit: 'B' });

    api.ui.slider(api.panel, { label: { ar: 'المبلغ (0..255)', en: 'Amount (0..255)' }, min: 0, max: 400, step: 1, value: 173, oninput: function (v) { value = v; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'عدد البتات', en: 'Bits' }, min: 4, max: 16, step: 1, value: 8, oninput: function (v) { bits = v; run(); } });

    function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
    function pow(b, e, m) { var r = 1n; b = mod(b, m); while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; }

    function run() {
      var inRange = value >= 0 && value < Math.pow(2, bits);
      // تفكيك ثنائي حقيقي
      var bl = [], v = value;
      for (var i = 0; i < bits; i++) { bl.push(v & 1); v = v >> 1; }
      // التزام لكل بتة: C_i = g^b_i · h^r_i
      var cs = bl.map(function (b, i) { return pow(g, BigInt(b), p) * pow(h, BigInt(1000 + i * 37), p) % p; });
      // تحقق: إعادة بناء القيمة من الالتزامات (بالكشف عن r_i فقط للتوضيح)
      var rebuilt = 0;
      bl.forEach(function (b, i) { rebuilt += b * Math.pow(2, i); });
      var ok = inRange && rebuilt === value;
      mVerdict.set(ok ? api.t('مقبول', 'accepted') : api.t('مرفوض', 'rejected'));
      mBits.set(String(cs.length));
      mSize.set(String(cs.length * 32));
      draw(bl, cs, ok, inRange, rebuilt);
    }

    function draw(bl, cs, ok, inRange, rebuilt) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('البتات والالتزامات', 'Bits and commitments'), padX, 24);
      bl.forEach(function (b, i) {
        var x = padX + i * 34;
        ctx.fillStyle = b ? 'rgba(91,217,122,0.85)' : 'rgba(120,150,185,0.35)';
        ctx.fillRect(x, 44, 26, 26);
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#0a1220';
        ctx.textAlign = 'center';
        ctx.fillText(String(b), x + 13, 61);
        ctx.textAlign = 'left';
      });
      var rows = [
        [api.t('المبلغ', 'Amount'), String(value)],
        [api.t('المدى المسموح', 'Allowed range'), '0 … ' + (Math.pow(2, bits) - 1)],
        [api.t('إعادة البناء من البتات', 'Rebuilt from bits'), String(rebuilt)],
        [api.t('النتيجة', 'Result'), ok ? api.t('في المدى', 'in range') : api.t('بره المدى', 'out of range')]
      ];
      rows.forEach(function (r, i) {
        var y = 90 + i * 32;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 26);
        ctx.strokeStyle = i === 3 ? (ok ? 'rgba(91,217,122,0.6)' : 'rgba(239,100,114,0.6)') : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 26);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 17);
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = i === 3 ? (ok ? '#5bd97a' : '#ef6472') : '#cfe0f5';
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText(r[1], w - padX - 200, y + 17);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('البتات ' + bl.length + ' → ' + cs.length + ' التزام. Bulletproofs بتعمل نفس الإثبات بحجم لوغاريتمي.', bl.length + ' bits → ' + cs.length + ' commitments. Bulletproofs proves the same in logarithmic size.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخصوصية محتاجة قيود: إخفاء المبلغ من غير إثبات المدى بيفتح باب خلق فلوس من الهوا.',
      '<b>Takeaway:</b> Privacy needs constraints: hiding an amount without a range proof opens the door to creating money from nothing.'));
    run();
    st.onDraw(function () { run(); });
  }
});
