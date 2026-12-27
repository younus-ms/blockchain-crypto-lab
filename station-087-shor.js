LAB.define({
  id: 'shor', num: 87, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="4" ry="9"/></svg>',
  title: { ar: 'خوارزمية شور: العامل المشترك من الدورة', en: 'Shor\u2019s algorithm: factors from a period' },
  subtitle: { ar: 'الكم', en: 'Quantum' },
  card: { ar: 'شوف الجزء الكلاسيكي من شور بأرقام صغيرة: دوّر على الدورة، وبعدين استخرج العوامل بـ gcd.', en: 'See the classical part of Shor on small numbers: find the period, then extract factors with gcd.' },
  fact: {
    ar: 'شور بيحوّل التحليل لمسألة دورة: اختار a، احسب دورة a^x mod N. لو الدورة r زوجية، فـ gcd(a^(r/2) ± 1, N) بيدي عامل. الجزء الكمي هو اللي بيلاقي r بسرعة؛ هنا بنحاكيه بإننا نجرب كل قيم r بالحساب العادي، وده مكتوب صريح في الشاشة. الأرقام كلها محسوبة فعليًا: gcd وmod حقيقيين، مفيش محاكاة كمومية حقيقية.',
    en: 'Shor turns factoring into a period problem: pick a, compute the period of a^x mod N. If the period r is even, then gcd(a^(r/2) ± 1, N) yields a factor. The quantum part finds r quickly; here it is simulated by trying every r with ordinary arithmetic, and the screen says so explicitly. Every number is computed for real: actual gcd and mod, no real quantum simulation.'
  },
  plain: {
    ar: [
      "خوارزمية شور مش سحر: هي بتعتمد على فكرة كلاسيكية بسيطة، والجزء الكمي بيخدمها في خطوة واحدة بس. الفكرة: لو عندك عدد N عايز تحلله، اختار أساس a، واحسب المتسلسلة a^x mod N، ولاقي «الدورة» r: أصغر عدد خطوات بترجع بعدها المتسلسلة لنفس القيمة. لو r زوجية، احسب a^(r/2) − 1 و a^(r/2) + 1، وبعدين القاسم المشترك الأكبر لكل واحد مع N — غالبًا بيطلع عامل.",
      "تخيّلها زي ساعة عقارب: العقرب بيرجع لنفس المكان كل فترة ثابتة، واللي بتلاقيه هو طول الفترة. لو الفترة اتقسمت نصين، النص التاني بيوريك اتجاه مختلف، ومنه بتستخرج العوامل.",
      "في الشاشة بتختار العدد (15 أو 21 أو 35) والأساس a. البرنامج بيحسب المتسلسلة ويطلع الدورة بالحساب العادي (مش محاكاة كمومية — ده مكتوب صريح)، وبيعرض أول 16 قيمة في رسم، وبعدين بيحسب gcd حقيقي. عند 15 وa=2: المتسلسلة 2، 4، 8، 1 فالدورة 4 (زوجية)، و2^(4/2) = 4، فـgcd(3, 15) = 3 و gcd(5, 15) = 5، والنتيجة 15 = 3 × 5. جرّب a=3: الدورة فردية، فالمحاولة بتفشل — وده جزء حقيقي من الخوارزمية، مش عيب.",
      "الفايدة خارج الدرس إن ده يوضّح ليه الخطر الكمي على التوقيعات مش على التجزئة: شور بيستغل بنية رياضية موجودة في ECDSA وRSA. Grover (المحطة اللي بعدها) بيقلل قوة التجزئة للنص بس، وده أسهل في التعويض."
    ],
    en: [
      "Shor's algorithm is not magic: it rests on a simple classical idea, and the quantum part serves exactly one step of it. The idea: to factor a number N, pick a base a, compute the sequence a^x mod N, and find its period r, the smallest number of steps after which the sequence returns to its starting value. If r is even, compute a^(r/2) − 1 and a^(r/2) + 1, then the greatest common divisor of each with N, which usually yields a factor.",
      "Think of a clock face. The hand returns to the same place every fixed interval, and what you are finding is the length of that interval. Split the interval in half and the midpoint points somewhere else, and from that you extract the factors.",
      "On screen you choose the number, 15, 21 or 35, and the base a. The program computes the sequence, finds the period by ordinary arithmetic, not a quantum simulation, and says so, plots the first sixteen values, then computes a real gcd. At 15 with a = 2 the sequence is 2, 4, 8, 1 so the period is 4, even, and 2^(4/2) = 4, giving gcd(3, 15) = 3 and gcd(5, 15) = 5, so 15 = 3 × 5. Try a = 3: the period is odd and the attempt fails, which is a genuine part of the algorithm rather than a defect.",
      "Beyond the lesson this shows why the quantum risk falls on signatures rather than on hashing. Shor exploits mathematical structure that exists in ECDSA and RSA. Grover, the next station, only halves hash strength, which is much easier to compensate for."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر a وشوف إمتى بتطلع دورة زوجية وإمتى بتفشل المحاولة.',
    en: 'Change a and see when the period is even and when the attempt fails.'
  },
  task: { ar: 'حلّل 15 لعاملين بالطريقة دي.', en: 'Factor 15 into two factors this way.' },
  schematic: false,
  source: { label: 'Shor — Polynomial-Time Algorithms for Prime Factorization (1994)', url: 'https://arxiv.org/abs/quant-ph/9508027' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var N = 15, a = 2;
    var mPeriod = api.metric({ label: { ar: 'الدورة r', en: 'Period r' } });
    var mFactors = api.metric({ label: { ar: 'العوامل', en: 'Factors' } });
    var mVerdict = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });
    var goal = api.goal(api.t('حلّل العدد.', 'Factor the number.'));
    var seq = [];

    api.ui.segmented(api.panel, { label: { ar: 'العدد', en: 'Number' }, value: 15, options: [{ value: 15, label: { ar: '15', en: '15' } }, { value: 21, label: { ar: '21', en: '21' } }, { value: 35, label: { ar: '35', en: '35' } }], onchange: function (v) { N = Number(v); a = 2; run(); } });
    api.ui.slider(api.panel, { label: { ar: 'الأساس a', en: 'Base a' }, min: 2, max: 13, step: 1, value: 2, oninput: function (v) { a = v; run(); } });

    function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = y; y = x % y; x = t; } return x; }

    function run() {
      // الدورة: أصغر r>0 بحيث a^r ≡ 1 (mod N)
      seq = [];
      var x = a % N, r = 0;
      for (var i = 1; i <= 200; i++) {
        seq.push(x);
        if (x === 1 % N) { r = i; break; }
        x = (x * a) % N;
      }
      var ok = false, f1 = 0, f2 = 0;
      if (r > 0 && r % 2 === 0) {
        var half = 1;
        for (var j = 0; j < r / 2; j++) half = (half * a) % N;
        f1 = gcd(half - 1, N); f2 = gcd(half + 1, N);
        ok = f1 > 1 && f1 < N;
      }
      mPeriod.set(r ? String(r) : api.t('مفيش', 'none'));
      mFactors.set(ok ? f1 + ' × ' + f2 : '—');
      mVerdict.set(ok ? api.t('نجح', 'factored') : api.t('فشل', 'failed'));
      goal.set(ok, ok ? api.t(N + ' = ' + f1 + ' × ' + f2 + ' من الدورة r = ' + r + '.', N + ' = ' + f1 + ' × ' + f2 + ' from period r = ' + r + '.') : api.t('جرّب أساس تاني (دورة فردية أو gcd = 1).', 'Try another base (odd period or gcd = 1).'));
      draw(r, ok, f1, f2);
    }

    function draw(r, ok, f1, f2) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillText('sequence ' + a + '^x mod ' + N, padX, 24);
      ctx.restore();
      var maxV = Math.max.apply(null, seq.concat([N]));
      var baseY = 130, maxH = 70;
      seq.slice(0, 16).forEach(function (v, i) {
        var bh = Math.max(2, v / maxV * maxH);
        var x = padX + i * ((w - padX * 2) / 16);
        ctx.fillStyle = r && i === r - 1 ? '#ffce78' : 'rgba(120,190,255,0.75)';
        ctx.fillRect(x, baseY - bh, 16, bh);
        ctx.font = '500 8.5px ui-monospace,monospace';
        ctx.fillStyle = 'rgba(200,220,240,0.9)';
        ctx.textAlign = 'center';
        ctx.fillText(String(v), x + 8, baseY - bh - 4);
        ctx.textAlign = 'left';
      });
      var rows = [
        [api.t('الدورة r', 'period r'), r ? String(r) : '—'],
        [api.t('a^(r/2) − 1 و N', 'a^(r/2) − 1 and N'), ok ? String(f1) : '—'],
        [api.t('a^(r/2) + 1 و N', 'a^(r/2) + 1 and N'), ok ? String(f2) : '—']
      ];
      rows.forEach(function (row, i) {
        var y = 160 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(row[0], padX + 10, y + 16);
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = ok ? '#9be8b4' : 'rgba(200,220,240,0.9)';
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.fillText(row[1], w - padX - 120, y + 16);
        ctx.restore();
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الدورة محسوبة بالحساب العادي هنا: الكم هو اللي بيلاقيها بسرعة على أرقام كبيرة.', 'The period is found with ordinary arithmetic here: the quantum step is what finds it fast for large numbers.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخطر الكمي مش على التجزئة: على التوقيع والمفاتيح. شور بيكسر ECDSA وRSA، وGrover بس بيقلل قوة التجزئة للنص.',
      '<b>Takeaway:</b> The quantum risk is not to hashing: it is to signatures and keys. Shor breaks ECDSA and RSA, while Grover only halves hash strength.'));
    run();
    st.onDraw(function () { run(); });
  }
});
