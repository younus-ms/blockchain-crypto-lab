LAB.define({
  id: 'oracle', num: 58, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  title: { ar: 'الأوراكل: سعر واحد ولا خمسة؟', en: 'Oracles: one price or five?' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'حرّف مصدر سعر واحد وشوف الفرق بين السعر اللحظي، الوسيط، والمتوسط الزمني.', en: 'Skew one price source and compare the spot price, the median, and the time-weighted average.' },
  fact: {
    ar: 'العقود مش بتشوف السوق: بتقرأ رقم من بروتوكول أوراكل. لو الرقم من مصدر واحد، تحريفه بيكلّف المهاجم تكلفة تحريف مصدر واحد بس. الوسيط بين 5 مصادر بيتطلب تحريف 3 مصادر. المتوسط الزمني (TWAP) بيوزّع السعر على مدة، فتحريف بلوك واحد بيأثر بنسبة صغيرة. الحساب هنا حقيقي: الوسيط والمتوسط محسوبين من الأرقام المعروضة.',
    en: 'Contracts cannot see the market: they read a number from an oracle protocol. With a single source, manipulation costs the attacker one source. A median of five sources needs three skewed sources. A time-weighted average spreads the price over time, so one manipulated block moves it only slightly. The computation here is real: median and average are computed from the numbers shown.'
  },
  plain: {
    ar: [
      "العقد الذكي مش بيشوف السوق: هو بيقرا رقم من عقد تاني اسمه أوراكل. والأوراكل مش ساحر: هو بيجمع أسعار من مصادر، وبيقدّم للعقود رقم واحد. الجودة هنا مش في الاسم، في عدد المصادر ومدة القياس: مصدر واحد يعني المهاجم لازم يحرّف مصدر واحد بس، وخمسة مصادر يعني لازم يحرّف ثلاثة على الأقل، والمتوسط الزمني بيوزّع التأثير على مدة فبيقل.",
      "تخيّلها زي ما تسأل خمس أشخاص عن سعر عربية: لو واحد منهم غلط، الوسيط بيتجاهله؛ لكن لو سألت واحد بس، الغلط بيبقى هو الإجابة. والوسيط مش بيختار «الصح»، هو بس بيمنع رقم شاذ من إنه يقرر لوحده.",
      "في الشاشة خمسة مصادر حوالين 2000 دولار (2010، 1990، 2005، 1995)، والمنزلق بيحرّف المصدر الأول. البرنامج بيحسب تلات أرقام: السعر اللحظي (المصدر الأول بعد التحريف)، والوسيط (الرقم اللي في النص بعد الترتيب)، والمتوسط الزمني (المصدر الأول لبلوك واحد + المصدر التاني لتسعة بلوكات). عند تحريف −40%: اللحظي بينزل لـ1200، والوسيط يفضل 1995، والمتوسط الزمني ينزل لـ1929 بس. الخطوط الثلاثة مرسومة على نفس الرسم، فبتشوف الفرق بعينك.",
      "الفايدة خارج الدرس إن «سعر الأوراكل» جملة لازم تتفحص: أي بروتوكول بيقولك سعره من أوراكل، اسأل من كام مصدر، وعلى أي مدة، ومين يقدر يغيّرهم. الإجابة دي هي الفرق بين بروتوكول بيتسرق وبروتوكول صامد."
    ],
    en: [
      "A smart contract cannot see the market: it reads a number from another contract called an oracle. And an oracle is no magician: it gathers prices from sources and hands contracts a single figure. Quality is not in the name but in how many sources it reads and over what period. One source means an attacker has to skew one source, five sources means at least three, and a time-weighted average spreads the effect over time so it shrinks.",
      "Think of asking five people the price of a car. If one is wrong the median ignores it; ask only one and the wrong answer becomes the answer. The median does not pick \"the right\" figure, it merely stops an outlier from deciding alone.",
      "On screen five sources cluster around two thousand dollars (2010, 1990, 2005, 1995), and the slider skews the first. The program computes three figures: the spot price, the first source after skewing; the median, the middle value once sorted; and the time-weighted average, where the first source counts for one block and the second for nine. At a forty percent skew the spot falls to 1,200, the median stays at 1,995 and the average only slips to 1,929. All three lines are drawn on the same chart, so the gap is visible.",
      "Beyond the lesson, \"the oracle's price\" is a phrase that must be examined. Whenever a protocol says its price comes from an oracle, ask how many sources, over what period, and who can change them. The answer separates a protocol that gets robbed from one that holds."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّف المصدر الأول بـ −40% وشوف مين اللي بيتأثر: اللحظي، الوسيط، ولا TWAP.',
    en: '<b>Try this:</b> skew source 1 by −40% and see which one moves: spot, median, or TWAP.'
  },
  task: { ar: 'حرّف مصدر واحد ولاحظ الفرق بين الوسيط واللحظي.', en: 'Skew one source and watch the median and spot diverge.' },
  schematic: false,
  source: { label: 'Chainlink docs — decentralized data feeds and aggregation', url: 'https://docs.chain.link/data-feeds' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var skew = -0.4;
    var sources = [2000, 2010, 1990, 2005, 1995];
    var mSpot = api.metric({ label: { ar: 'السعر اللحظي (مصدر 1)', en: 'Spot (source 1)' }, unit: '$' });
    var mMed = api.metric({ label: { ar: 'الوسيط (5 مصادر)', en: 'Median (5 sources)' }, unit: '$' });
    var mTwap = api.metric({ label: { ar: 'المتوسط الزمني', en: 'TWAP' }, unit: '$' });

    api.ui.slider(api.panel, { label: { ar: 'تحريف المصدر الأول', en: 'Skew source 1' }, min: -50, max: 50, step: 1, value: -40, format: function (v) { return v + '%'; }, oninput: function (v) { skew = v / 100; calc(); } });

    function calc() {
      var spot = sources[0] * (1 + skew);
      var arr = [spot, sources[1], sources[2], sources[3], sources[4]].slice().sort(function (a, b) { return a - b; });
      var med = arr[2];
      // TWAP: 10 بلوكات، بلوك واحد محرّف بس
      var twap = (spot + sources[1] * 9) / 10;
      mSpot.set(spot.toFixed(0));
      mMed.set(med.toFixed(0));
      mTwap.set(twap.toFixed(0));
      draw(spot, med, twap);
    }

    function draw(spot, med, twap) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28, baseY = h - 46, maxV = 2600, minV = 1200;
      function yOf(v) { return baseY - (v - minV) / (maxV - minV) * (baseY - 40); }
      ctx.textAlign = 'center';
      var bars = [
        [api.t('مصدر 1', 'src 1'), spot, skew !== 0 ? '#ef6472' : '#5bd97a'],
        [api.t('مصدر 2', 'src 2'), sources[1], '#5bd97a'],
        [api.t('مصدر 3', 'src 3'), sources[2], '#5bd97a'],
        [api.t('مصدر 4', 'src 4'), sources[3], '#5bd97a'],
        [api.t('مصدر 5', 'src 5'), sources[4], '#5bd97a']
      ];
      var bw = Math.min(46, (w - padX * 2) / 9);
      bars.forEach(function (b, i) {
        var x = padX + 20 + i * (bw + 18);
        ctx.fillStyle = b[2];
        ctx.globalAlpha = 0.75;
        ctx.fillRect(x, yOf(b[1]), bw, baseY - yOf(b[1]));
        ctx.globalAlpha = 1;
        ctx.font = '500 9px ui-monospace,monospace';
        ctx.fillStyle = 'rgba(200,215,235,0.9)';
        ctx.fillText(String(Math.round(b[1])), x + bw / 2, yOf(b[1]) - 5);
        ctx.font = '500 9px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(b[0], x + bw / 2, baseY + 14);
      });
      // خطوط الوسيط واللحظي وTWAP
      function hline(v, color, label, dash) {
        ctx.save();
        if (dash) ctx.setLineDash([5, 4]);
        ctx.strokeStyle = color; ctx.beginPath();
        ctx.moveTo(padX, yOf(v)); ctx.lineTo(w - padX, yOf(v)); ctx.stroke();
        ctx.restore();
        ctx.font = '600 9.5px ui-monospace,monospace';
        ctx.fillStyle = color;
        ctx.textAlign = 'right';
        ctx.fillText(label, w - padX - 4, yOf(v) - 4);
        ctx.textAlign = 'center';
      }
      hline(spot, 'rgba(239,100,114,0.9)', 'spot ' + spot.toFixed(0), false);
      hline(med, 'rgba(120,190,255,0.9)', 'median ' + med.toFixed(0), true);
      hline(twap, 'rgba(255,206,120,0.9)', 'TWAP ' + twap.toFixed(0), true);
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('البروتوكول اللي بيقرأ مصدر واحد بس بياخد السعر المحرّف زي ما هو.', 'A protocol reading a single source takes the skewed price as-is.'), padX, 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> قوة الأوراكل في عدد المصادر ومدة القياس، مش في اسمه. مصدر واحد = نقطة فشل واحدة.',
      '<b>Takeaway:</b> An oracle\u2019s strength is in how many sources it reads and over what time, not in its name. One source is one point of failure.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
