LAB.define({
  id: 'flashloan-manipulation', num: 57, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>',
  title: { ar: 'قرض وميض + تحريك السعر', en: 'Flash loan + price manipulation' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'استلف ETH في نفس المعاملة، ارميه في البركة عشان السعر ينهار، صفّي مركز متهور، وارجّع القرض قبل ما المعاملة تخلص.', en: 'Borrow ETH inside one transaction, dump it into the pool to crash the price, liquidate a leveraged position, and repay before the transaction ends.' },
  fact: {
    ar: 'القرض الوميض هو قرض بيتاخد وبيترجّع في نفس المعاملة: لو ما رجّعتش، كل حاجة بترجع زي ما كانت. الخطر مش في القرض نفسه، في إنه بيدي المهاجم سيولة ضخمة للحظات. لو البروتوكول بيقرأ السعر من البركة نفسها (سعر لحظي)، المهاجم بيحرّك السعر في المعاملة، بيصفّي مركز، وبيرجّع القرض. الحماية: سعر متوسط زمني (TWAP) أو سعر من عدة مصادر. الحساب هنا حقيقي بصيغة x×y=k: الأرقام كلها محسوبة من الرصيدين.',
    en: 'A flash loan is borrowed and repaid inside one transaction: if repayment fails, everything reverts. The risk is not the loan, it is the momentary liquidity it gives an attacker. If a protocol reads its price from the pool itself (spot), the attacker moves the price inside the transaction, liquidates a position, and repays. The defence is a time-weighted average price or a multi-source oracle. The computation here is real with x×y=k: every number is derived from the reserves.'
  },
  plain: {
    ar: [
      "القرض الوميض هو قرض بيتاخد وبيترجّع في نفس المعاملة: لو ما رجّعتوش قبل نهاية التنفيذ، المعاملة كلها بتترفض وكل حاجة بترجع زي ما كانت. ده ممكن لأن كل خطوات المعاملة بتتنفّذ في لحظة واحدة على الشبكة. الخطر مش في القرض نفسه — هو أداة محترمة — الخطر في إنه بيدي أي حد سيولة ضخمة للحظة واحدة، ولو بروتوكول تاني بيقرأ سعره من بركة سهل تحريكها، المهاجم بيستخدم اللحظة دي.",
      "تخيّلها زي قرض لمدة دقيقة واحدة بس: بترجّعه قبل ما الدقيقة تخلص، لكن في الدقيقة دي تقدر تحرّك سعر حاجة وتلعب بالسوق. اللي بيفرق إن الدقيقة دي مكشوفة للكل ومسجّلة، مش سر.",
      "في الشاشة بركة فيها 20 مليون USDC و10,000 ETH (سعر البداية 2000 دولار). المهاجم بياخد قرض وميض ETH ويرميها في البركة، فرصيد ETH بيزيد ورصيد USDC بيقل، والسعر بينهار. بروتوكول الإقراض بيقرأ السعر ده، ومركز الضحية (1000 ETH ضمان، مليون دولار دين، نسبة 80%) بينزل عامله تحت 1، فبيتصفّى. المهاجم بيسدد نص الدين، بياخد الضمان بخصم 5%، بيشتري ETH تاني عشان يرجّع القرض + رسم 0.09%، والباقي ربح. بدّل المفتاح لـTWAP: البروتوكول بيقرأ متوسط السعر الزمني، اللي ما اتأثرش بالرمية، فالتصفية بتفشل والربح صفر.",
      "الفايدة خارج الدرس إن الحماية مش «منع القروض الوميضة» — دي حاجة مش ممكنة ولا مطلوبة. الحماية إن أي سعر بتستخدمه في قرار مالي يبقى سعر مقاوم للتحريك: متوسط زمني، أو وسيط من مصادر متعددة، أو سعر من أوراكل خارجي."
    ],
    en: [
      "A flash loan is borrowed and repaid inside one transaction: fail to repay before execution ends and the whole transaction reverts, everything back as it was. That is possible because all the steps of a transaction execute in a single instant on the chain. The risk is not the loan itself, which is a legitimate tool, but that it hands anyone enormous liquidity for one moment. If another protocol reads its price from a pool that is easy to move, the attacker uses that moment.",
      "Think of a loan for exactly one minute. You repay before the minute is out, but during it you can move the price of something and play the market. What matters is that this minute is public and recorded, not secret.",
      "On screen the pool holds twenty million USDC and ten thousand ETH, a starting price of two thousand dollars. The attacker takes a flash loan of ETH and dumps it into the pool, so the ETH reserve rises, the USDC reserve falls and the price collapses. The lending protocol reads that price, the victim's position (a thousand ETH of collateral, a million dollars of debt, an eighty percent threshold) drops below a health factor of one and gets liquidated. The attacker repays half the debt, seizes collateral at a five percent discount, buys ETH back to repay the loan plus a 0.09% fee, and keeps the rest. Switch to TWAP and the protocol reads a time-weighted average untouched by the dump, the liquidation fails and the profit is zero.",
      "Beyond the lesson, the defence is not banning flash loans, which is neither possible nor desirable. The defence is that any price used in a financial decision must resist manipulation: a time-weighted average, a median across several sources, or an external oracle."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل الهجوم على سعر لحظي، بعدين بدّل لـ TWAP وشوف التصفية بتفشل.',
    en: '<b>Try this:</b> run the attack on a spot price, then switch to TWAP and watch the liquidation fail.'
  },
  task: { ar: 'صفّي المركز في معاملة واحدة من غير ما تدفع من جيبك.', en: 'Liquidate the position in one transaction without paying from your own pocket.' },
  schematic: false,
  source: { label: 'Ethereum.org — flash loans and oracle manipulation', url: 'https://ethereum.org/en/developers/docs/defi/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var twap = false, dump = 5000;
    var goal = api.goal(api.t('شغّل الهجوم.', 'Run the attack.'));
    var mPrice = api.metric({ label: { ar: 'سعر ETH في البركة', en: 'Pool ETH price' }, unit: '$' });
    var mHF = api.metric({ label: { ar: 'عامل صحة الضحية', en: 'Victim health' } });
    var mProfit = api.metric({ label: { ar: 'ربح المهاجم', en: 'Attacker profit' }, unit: '$' });
    var res = null;

    // البركة والضحية
    var Rx = 20000000, Ry = 10000; // USDC / ETH
    var k = Rx * Ry;
    var colEth = 1000, debt = 1000000, thr = 0.8;
    var flashFee = 0.0009;

    api.ui.slider(api.panel, { label: { ar: 'ETH اللي المهاجم بيرميها', en: 'ETH the attacker dumps' }, min: 500, max: 6000, step: 100, value: 5000, oninput: function (v) { dump = v; run(); } });
    api.ui.toggle(api.panel, { label: { ar: 'سعر TWAP بدل اللحظي', en: 'TWAP price instead of spot' }, value: false, onLabel: { ar: 'TWAP', en: 'TWAP' }, offLabel: { ar: 'لحظي', en: 'spot' }, onchange: function (v) { twap = v; run(); } });
    api.ui.button(api.panel, { label: { ar: 'شغّل الهجوم', en: 'Run attack' }, onclick: function () { run(); } });

    function run() {
      // 1) القرض الوميض: المهاجم يستلف dump ETH من مُقرض خارجي
      // 2) يبيعها في البركة: رصيد ETH يقل، USDC يزيد
      var Ry2 = Ry + dump;            // بيع ETH بيزوّد رصيد ETH في البركة
      var Rx2 = k / Ry2;              // ورصيد USDC بيقل عشان k يفضل ثابت
      var priceAfter = Rx2 / Ry2;     // فالسعر بينزل
      var priceBefore = Rx / Ry;
      var usdcOut = Rx - Rx2;         // اللي قبضه المهاجم من البيع
      // 3) السعر اللي البروتوكول بيقراه
      var used = twap ? priceBefore : priceAfter;
      var hf = colEth * used * thr / debt;
      // 4) التصفية: سداد نصف الدين وربح خصم 5% على الضمان
      var repay = debt / 2;
      var seizedUsd = repay * 1.05;      // الضمان المأخوذ بخصم 5% على السعر المحرّف
      var feeEth = dump * flashFee;      // رسم القرض الوميض بالـ ETH
      var profit = 0, ok = false, seizedEth = 0, buyEth = 0, buyCost = 0, usdcLeft = 0;
      if (hf < 1) {
        seizedEth = seizedUsd / priceAfter;          // كمية ETH اللي اتحجزت
        buyEth = dump + feeEth - seizedEth;          // المطلوب شراؤه عشان يرجّع القرض والرسم
        buyCost = Rx2 * 1000 * buyEth / ((Ry2 - buyEth) * 997);
        usdcLeft = usdcOut - repay - buyCost;        // الصافي بعد كل الخطوات
        profit = usdcLeft;
        ok = true;
      }
      res = { priceBefore: priceBefore, priceAfter: priceAfter, used: used, hf: hf, profit: profit, ok: ok, Rx2: Rx2, Ry2: Ry2, usdcOut: usdcOut, seizedEth: seizedEth, buyCost: buyCost };
      mPrice.set(used.toFixed(0));
      mHF.set(hf.toFixed(3));
      mProfit.set(ok ? profit.toFixed(0) : '0');
      goal.set(ok, ok ? api.t('المركز اتصفّى في نفس المعاملة بربح $' + profit.toFixed(0) + '.', 'The position was liquidated inside one transaction for $' + profit.toFixed(0) + ' profit.') : api.t('TWAP منع الهجوم: السعر المستخدم ما اتحركش.', 'TWAP blocked the attack: the price used did not move.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('خطوات المعاملة الواحدة', 'Steps inside one transaction'), padX, 24);
      var steps = [
        [api.t('1) قرض وميض: ' + dump + ' ETH', '1) flash borrow ' + dump + ' ETH'), true],
        [api.t('2) بيع في البركة ← السعر ' + (res ? res.priceAfter.toFixed(0) : '—') + ' دولار', '2) dump into pool → price $' + (res ? res.priceAfter.toFixed(0) : '—')), true],
        [api.t('3) البروتوكول بيقرأ ' + (twap ? 'TWAP' : 'السعر اللحظي') + ' = ' + (res ? res.used.toFixed(0) : '—') + ' دولار', '3) protocol reads ' + (twap ? 'TWAP' : 'spot') + ' = $' + (res ? res.used.toFixed(0) : '—')), !!(res && res.hf < 1)],
        [api.t('4) تصفية الضحية', '4) liquidate the victim'), !!(res && res.ok)],
        [api.t('5) إرجاع القرض + الرسم', '5) repay loan + fee'), !!(res && res.ok)]
      ];
      steps.forEach(function (s, i) {
        var y = 42 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = s[1] ? 'rgba(91,217,122,0.5)' : 'rgba(239,100,114,0.55)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = s[1] ? 'rgba(210,235,220,0.95)' : 'rgba(239,100,114,0.95)';
        ctx.fillText(s[0], padX + 10, y + 16);
      });
      if (res) {
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(140,165,195,0.9)';
        ctx.fillText(api.t('بركة بعد الرمي: ' + res.Ry2.toFixed(0) + ' ETH / ' + Math.round(res.Rx2).toLocaleString('en-US') + ' USDC · ثابت k لسه ' + k.toExponential(2), 'Pool after dump: ' + res.Ry2.toFixed(0) + ' ETH / ' + Math.round(res.Rx2).toLocaleString('en-US') + ' USDC · k still ' + k.toExponential(2)), padX, h - 14);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القرض الوميض مش ثغرة، هو أداة. الثغرة إن بروتوكول يقرأ سعر لحظي من بركة يقدر حد يحرّكها في معاملة واحدة.',
      '<b>Takeaway:</b> A flash loan is not a bug, it is a tool. The bug is a protocol reading a spot price from a pool someone can move inside one transaction.'));
    run();
    st.onDraw(function () { draw(); });
  }
});
