LAB.define({
  id: 'optimistic-window', num: 63, category: 'scaling',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>',
  title: { ar: 'الرول أب المتفائل: نافذة الاعتراض', en: 'Optimistic rollup: the challenge window' },
  subtitle: { ar: 'التوسّع', en: 'Scaling' },
  card: { ar: 'سحب من L2 بيستنى 7 أيام. شوف ليه، ومين بيدفع تكلفة الانتظار، وإيه اللي بيخلي الكذب مش مربح.', en: 'An L2 withdrawal waits seven days. See why, who pays for the wait, and what makes lying unprofitable.' },
  fact: {
    ar: 'الرول أب المتفائل بيفترض إن المعاملات صحيحة، وبيحط مدة (نافذة اعتراض) أي حد فيها يقدر يقدم دليل غش. السحب بيتأجل للمدة دي عشان لو السلسلة غلط، مفيش فلوس تخرج. التكلفة الحقيقية: رأس المال المحبوس. الحساب هنا حقيقي: كلفة الفرصة = المبلغ × الفائدة السنوية × المدة ÷ 365، والقرار الاقتصادي للمهاجم محسوب من التأمين واحتمال الاكتشاف.',
    en: 'An optimistic rollup assumes transactions are valid and gives a window during which anyone can submit a fraud proof. Withdrawals are delayed for that window so that if the chain is wrong, no funds leave. The real cost is locked capital. The computation here is real: opportunity cost = amount × annual rate × days ÷ 365, and the attacker\u2019s economics are computed from the bond and the chance of detection.'
  },
  plain: {
    ar: [
      "الرول أب المتفائل بيفترض إن المعاملات صحيحة من غير ما يتحقق منها، وبيحط مدة اسمها «نافذة الاعتراض» أي حد فيها يقدر يقدم دليل إن فيه غش. عشان كده السحب من L2 لـL1 بيتأجل للمدة دي: لو السلسلة غلط، مفيش فلوس بتخرج قبل ما حد يثبت الغلط. التكلفة الحقيقية مش الرسوم، هي رأس المال المحبوس طول المدة.",
      "تخيّلها زي شيك بنكي بيستنى أيام قبل ما يتحول: لو حد اعترض عليه في الفترة دي، الفلوس ما بتخرجش. الشيك نفسه مش مشكلة، الانتظار هو الثمن.",
      "في الشاشة بتحدد مبلغ السحب، والتأمين كنسبة من المبلغ، واحتمال اكتشاف الغش. البرنامج بيحسب تكلفة الانتظار = المبلغ × 5% سنوي × 7 أيام ÷ 365. وبالنسبة للغش، بيحسب القيمة المتوقعة = (1 − احتمال الاكتشاف) × المبلغ − احتمال الاكتشاف × التأمين. لو النتيجة موجبة، الغش مربح، والعدّاد بيقول كده. عند 50,000 دولار وتأمين 10% واحتمال اكتشاف 60%، القيمة المتوقعة سالبة، فالغش مش مربح — ولو قللت التأمين أو خفضت احتمال الاكتشاف، الأرقام بتنقلب.",
      "الفايدة خارج الدرس إن ده يفسّر ليه سحب من بعض شبكات L2 بياخد أيام بينما الإيداع دقايق، وليه في خدمات «سحب سريع» بتاخد رسوم: هي بتشتري منك الانتظار. ويفسّر كمان إن أمان النظام كله متوقف على وجود ناس بتراقب وبتقدم أدلة."
    ],
    en: [
      "An optimistic rollup assumes transactions are valid without checking them and sets a period, the challenge window, during which anyone may submit evidence of fraud. Withdrawals from L2 to L1 are delayed for that period so that if the chain is wrong, no funds leave before someone proves it. The real cost is not the fee, it is the capital locked for the duration.",
      "Think of a bank cheque that takes days to clear. If someone objects during that time the money does not move. The cheque is not the problem, the wait is the price.",
      "On screen you set the withdrawal amount, the bond as a share of it, and the chance of detection. The program computes the cost of waiting as amount × 5% a year × 7 days ÷ 365. For fraud it computes expected value as (1 − detection chance) × amount − detection chance × bond. A positive result means cheating pays, and the counter says so. At fifty thousand dollars with a ten percent bond and a sixty percent detection chance the expected value is negative, so fraud does not pay; lower the bond or the detection chance and the numbers flip.",
      "Beyond the lesson this explains why withdrawals from some L2 networks take days while deposits take minutes, and why fast-withdrawal services charge a fee: they are buying the wait from you. It also shows that the whole system's safety depends on someone actually watching and submitting proofs."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر المبلغ وشوف تكلفة الانتظار، بعدين كبّر التأمين وشوف امتى الغش يبقى خسارة.',
    en: 'Grow the amount and watch the waiting cost, then grow the bond and see when fraud becomes a loss.'
  },
  task: { ar: 'احسب تكلفة انتظار السحب، وامتى الغش يبقى مش مربح.', en: 'Compute the cost of the withdrawal wait, and when fraud stops paying.' },
  schematic: false,
  source: { label: 'Optimism docs — withdrawal delays and fault proofs', url: 'https://docs.optimism.io/stack/protocol/overview' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var amount = 50000, days = 7, apr = 0.05, bondPct = 0.10, detect = 0.60;
    var mWait = api.metric({ label: { ar: 'تكلفة الانتظار', en: 'Cost of waiting' }, unit: '$' });
    var mEV = api.metric({ label: { ar: 'قيمة الغش المتوقعة', en: 'Fraud expected value' }, unit: '$' });
    var mVerdict = api.metric({ label: { ar: 'الغش', en: 'Fraud' } });

    api.ui.slider(api.panel, { label: { ar: 'مبلغ السحب', en: 'Withdrawal' }, min: 1000, max: 500000, step: 1000, value: 50000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { amount = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'التأمين (% من المبلغ)', en: 'Bond (% of amount)' }, min: 1, max: 100, step: 1, value: 10, format: function (v) { return v + '%'; }, oninput: function (v) { bondPct = v / 100; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'احتمال الاكتشاف', en: 'Chance of detection' }, min: 0, max: 100, step: 5, value: 60, format: function (v) { return v + '%'; }, oninput: function (v) { detect = v / 100; calc(); } });

    function calc() {
      var waitCost = amount * apr * days / 365;
      var bond = amount * bondPct;
      // لو الغش اتم اكتشاف: المهاجم بيخسر التأمين. لو نجح: بيكسب المبلغ.
      var ev = (1 - detect) * amount - detect * bond;
      mWait.set(waitCost.toFixed(0));
      mEV.set(ev.toFixed(0));
      mVerdict.set(ev > 0 ? api.t('مربح', 'profitable') : api.t('مش مربح', 'not profitable'));
      draw(waitCost, bond, ev);
    }

    function draw(waitCost, bond, ev) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الخط الزمني للسحب', 'Withdrawal timeline'), padX, 24);
      var barY = 52, barH = 22, barW = w - padX * 2;
      ctx.fillStyle = 'rgba(120,150,185,0.22)';
      ctx.fillRect(padX, barY, barW, barH);
      ctx.fillStyle = 'rgba(255,206,120,0.75)';
      ctx.fillRect(padX, barY, barW * 0.86, barH);
      ctx.fillStyle = 'rgba(91,217,122,0.8)';
      ctx.fillRect(padX + barW * 0.86, barY, barW * 0.14, barH);
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#0a1220';
      ctx.fillText(api.t('نافذة الاعتراض: ' + days + ' أيام', 'challenge window: ' + days + ' days'), padX + 10, barY + 15);
      ctx.fillStyle = 'rgba(200,215,235,0.95)';
      ctx.fillText(api.t('تم', 'done'), padX + barW * 0.86 + 8, barY + 15);
      // صفوف الحساب
      var rows = [
        [api.t('رأس المال المحبوس', 'Locked capital'), '$' + amount.toLocaleString('en-US')],
        [api.t('تكلفة الفرصة (5% سنوي × 7 أيام)', 'Opportunity cost (5%/yr × 7 days)'), '$' + waitCost.toFixed(0)],
        [api.t('التأمين المطلوب', 'Required bond'), '$' + bond.toFixed(0)],
        [api.t('قيمة الغش المتوقعة', 'Expected value of fraud'), '$' + ev.toFixed(0)]
      ];
      rows.forEach(function (r, i) {
        var y = barY + barH + 26 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 16);
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = i === 3 ? (ev > 0 ? '#ef6472' : '#5bd97a') : '#cfe0f5';
        ctx.fillText('\u202A' + r[1], w - padX - 120, y + 16);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الانتظار هو التأمين: المدة لازم تكون أطول من الوقت اللي محتاجه مراقب عشان يثبت الغش.', 'The wait is the insurance: the window must outlast the time a watcher needs to prove fraud.'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> نافذة الاعتراض مقايضة: أمان مقابل سيولة. كل ما المدة أطول، الغش أصعب، ورأس المال بيتحبس أكتر.',
      '<b>Takeaway:</b> The challenge window is a trade: security for liquidity. The longer it is, the harder fraud becomes, and the more capital is locked.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
