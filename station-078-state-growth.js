LAB.define({
  id: 'state-growth', num: 78, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V14M10 20V9M16 20V5M22 20h-2"/></svg>',
  title: { ar: 'نمو الحالة: الحجم اللي بيكبر كل يوم', en: 'State growth: the size that grows every day' },
  subtitle: { ar: 'الشبكة', en: 'The network' },
  card: { ar: 'كل حساب جديد وكل خانة تخزين بتزيد حالة العقدة. احسب النمو السنوي، وشوف إيه اللي بيحله.', en: 'Every new account and storage slot grows the node\u2019s state. Compute the yearly growth, and see what fixes it.' },
  fact: {
    ar: 'الحالة هي كل الحسابات والأرصدة والتخزين في لحظة معينة. عقدة كاملة لازم تحتفظ بيها عشان تنفّذ بسرعة، وهي بتكبر مع الاستخدام. النمو = معاملات اليوم × بايت لكل أثر × 365. الحلول: تقليم (pruning) للتاريخ القديم، وعقود بلا حالة (stateless) بتتحقق من الحالة بإثبات، ورسوم على التخزين الدائم. الحساب هنا حقيقي من مدخلاتك.',
    en: 'State is every account, balance and storage slot at a moment in time. A full node keeps it to execute quickly, and it grows with usage. Growth = transactions per day × bytes per effect × 365. The fixes are pruning old history, stateless clients that verify state with a proof, and fees on long-lived storage. The computation here is real from your inputs.'
  },
  plain: {
    ar: [
      "«الحالة» هي كل حاجة العقدة محتفظة بيها دلوقتي: كل حساب ورصيده، وكل خانة تخزين في كل عقد. العقدة الكاملة بتحتفظ بالحالة عشان تنفّذ المعاملات بسرعة من غير ما تعيد بناء التاريخ. المشكلة إن الحالة بتكبر مع كل استخدام، ومش بتصغر لوحدها: حساب جديد، توكن جديد، خانة تخزين جديدة — كله بيتضاف.",
      "تخيّلها زي مخزن محل: كل منتج جديد بياخد رف، والرفوف بتزيد، والمحل بيحتاج مساحة أكبر. الحل مش إنك تبيع المنتجات (التاريخ)، الحل إنك تقلل اللي على الرفوف (الحالة الحيّة) أو تأجّر مساحة أرخص.",
      "في الشاشة بتحدد عدد المعاملات في اليوم وحجم الأثر لكل معاملة بالبايت. البرنامج بيحسب النمو السنوي = المعاملات × البايت × 365 ÷ 10^9 (جيجابايت). عند مليون معاملة يوميًا و120 بايت، النمو 43.8 جيجابايت في السنة. «الحالة الحيّة» محسوبة على آخر 90 يوم بس. مفتاح «تقليم التاريخ» بيوضّح الفرق: التقليم بيشيل التاريخ القديم (البلوكات القديمة)، لكن الحالة الحيّة نفسها لسه بتكبر. الرسم بيوري خطين: النمو الكامل، والخط الأفقي للحالة الحيّة بعد التقليم.",
      "الفايدة خارج الدرس إن أي نقاش عن «توسّع» البلوكتشين لازم يشمل الحالة مش بس سرعة المعاملات. عشان كده في رسوم على التخزين الدائم، وأبحاث عن عقود «بلا حالة» بتتحقق من الحالة بإثبات بدل ما تحتفظ بيها كلها."
    ],
    en: [
      "State is everything a node holds right now: every account and its balance, every storage slot in every contract. A full node keeps that state so it can execute transactions quickly without rebuilding history. The problem is that state grows with usage and never shrinks by itself: a new account, a new token, a new storage slot, all of it accumulates.",
      "Think of a shop's stockroom. Every new product takes a shelf, the shelves multiply, and the shop needs more space. The answer is not selling off the products, meaning the history, it is keeping fewer things on the shelves, meaning live state, or renting cheaper space.",
      "On screen you set transactions per day and the bytes each one leaves behind. The program computes yearly growth as transactions × bytes × 365 ÷ 10^9 for gigabytes. At a million transactions a day and 120 bytes that is 43.8 GB a year. Live state is computed over the last ninety days only. The \"prune history\" switch makes the difference visible: pruning removes old history, the old blocks, while live state keeps growing. The drawing shows two lines, full growth and the flat line of live state after pruning.",
      "Beyond the lesson, any discussion of blockchain scaling has to include state and not just transaction speed. That is why permanent storage carries fees, and why stateless designs are researched, verifying state with a proof rather than holding all of it."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر عدد المعاملات اليومية وشوف الحجم السنوي، بعدين شوف أثر التقليم.',
    en: 'Raise daily transactions and watch yearly size, then see what pruning removes.'
  },
  task: { ar: 'احسب نمو الحالة في سنة بشروطك.', en: 'Compute one year of state growth under your conditions.' },
  schematic: false,
  source: { label: 'Ethereum.org — state and statelessness', url: 'https://ethereum.org/en/developers/docs/ethereum-stack/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var txDay = 1000000, bytes = 120, prune = false;
    var mYear = api.metric({ label: { ar: 'نمو في سنة', en: 'Growth / year' }, unit: 'GB' });
    var mHist = api.metric({ label: { ar: 'تاريخ محفوظ', en: 'History kept' }, unit: 'GB' });
    var mState = api.metric({ label: { ar: 'حالة حالية', en: 'Live state' }, unit: 'GB' });

    api.ui.slider(api.panel, { label: { ar: 'معاملات/يوم', en: 'Tx / day' }, min: 100000, max: 10000000, step: 100000, value: 1000000, format: function (v) { return (v / 1e6).toFixed(2) + 'M'; }, oninput: function (v) { txDay = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'بايت لكل معاملة', en: 'Bytes per tx' }, min: 40, max: 500, step: 10, value: 120, oninput: function (v) { bytes = v; calc(); } });
    api.ui.toggle(api.panel, { label: { ar: 'تقليم التاريخ', en: 'Prune history' }, value: false, onLabel: { ar: 'مقلّم', en: 'pruned' }, offLabel: { ar: 'كامل', en: 'full' }, onchange: function (v) { prune = v; calc(); } });

    function calc() {
      var perYearGB = txDay * bytes * 365 / 1e9;
      var live = txDay * bytes * 90 / 1e9; // آخر 90 يوم كحالة حيّة
      var hist = prune ? live : perYearGB;
      mYear.set(perYearGB.toFixed(1));
      mHist.set(hist.toFixed(1));
      mState.set(live.toFixed(2));
      draw(perYearGB, hist, live);
    }

    function draw(perYearGB, hist, live) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, plotW = w - padX * 2, plotH = h - 90;
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: 0, xmax: 5, ymin: 0, ymax: Math.max(perYearGB * 5, 1) });
      window.LAB.curve(ctx, P, function (y) { return perYearGB * y; }, 'rgba(120,190,255,0.9)', 2);
      if (prune) window.LAB.curve(ctx, P, function (y) { return live; }, 'rgba(91,217,122,0.9)', 2);
      ctx.textAlign = 'left';
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('سنين ←', 'years →'), padX + plotW - 60, h - 46);
      ctx.fillText(api.t('↑ GB', '↑ GB'), padX - 26, 56);
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.fillText(perYearGB.toFixed(1) + ' GB/year' + (prune ? '   pruned: ' + live.toFixed(2) + ' GB' : ''), padX, 24);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('التقليم بيشيل التاريخ، مش الحالة: الحالة الحيّة لسه بتكبر.', 'Pruning removes history, not state: the live state still grows.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التوسّع مش بس سرعة معاملات: هو كمان حجم الحالة اللي كل عقدة لازم تحمله. اللي بيحدّه رسوم تخزين أو إثباتات بلا حالة.',
      '<b>Takeaway:</b> Scaling is not only transaction speed: it is also the state size every node must hold. What bounds it is storage pricing or stateless proofs.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
