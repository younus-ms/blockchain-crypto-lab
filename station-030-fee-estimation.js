LAB.define({
  id: 'fee-estimation', num: 30, category: 'tx',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19V9M9 19V5M14 19v-6M19 19v-9"/></svg>',
  title: { ar: 'تقدير الرسوم: احتمالات مش وعد', en: 'Fee estimation: probabilities, not promises' },
  subtitle: { ar: 'الرسوم', en: 'Fees' },
  card: { ar: 'اختار عدد التأكيدات اللي مستعد تستنى، وشوف معدل الرسوم اللي كان بيدخل البلوكات فعليًا.', en: 'Pick how many blocks you are willing to wait and see the fee rate that actually made it into blocks.' },
  fact: {
    ar: 'المحافظ بتقدّر الرسوم من تاريخ البلوكات: بتبص على معدلات الرسوم اللي دخلت في آخر N بلوك، وتاخد النسبة المئوية اللي بتضمن الدخول في عدد التأكيدات المطلوب. لو عايز تأكيد واحد بتدفع أعلى معدل، ولو مستعد تستنى 6 بلوكات بتدفع أقل. التوزيع هنا مبني على بيانات محاكاة معلنة الشكل (توزيع لوغاريتمي طبيعي حول معدل أساسي)، والنتيجة نسبة مئوية حقيقية من نفس العيّنة.',
    en: 'Wallets estimate fees from block history: look at the rates that actually confirmed over the last N blocks and take the percentile that gets you into the target number of blocks. One confirmation means a high rate, six blocks means a lower one. The distribution here is a declared synthetic shape (log-normal around a base rate), and the output is a real percentile of that same sample.'
  },
  plain: {
    ar: [
      "المحفظة لما تقترح عليك رسوم، مش بتعرف المستقبل: بتبص على اللي حصل. بتجمع معدلات الرسوم اللي دخلت فعلًا في البلوكات الأخيرة، وبتشوف عند أي معدل دخلت النسبة اللي بتضمن الوصول في عدد البلوكات اللي إنت مستعد تستنى. عايز تأكيد واحد؟ هتدفع في الشريحة العليا. مستعد تستنى ست بلوكات؟ هتدفع أقل. الفرق إن ده احتمال مش وعد.",
      "تخيّلها زي ما تسأل سواقين عن مدة الطريق: الإجابة «غالبًا 20 دقيقة» مبنية على رحلات فاتت في نفس الوقت، مش ضمان إن طريقك النهارده هياخد 20 دقيقة. لو في حادثة، التقدير بيطلع غلط، وده مش عيب في السواقين.",
      "في الشاشة عيّنة من 600 معدل رسوم موزعة بشكل لوغاريتمي طبيعي حول 18 سات/بايت (توزيع معلن كشكل تعليمي، مش بيانات سوق حقيقية). المنزلق بيحدد عدد التأكيدات المستهدفة، والنسبة المئوية المطلوبة بتتحسب كـ95% ناقص 6 نقاط لكل بلوك انتظار إضافي (بحد أدنى 5%)، والبرنامج بياخد من العيّنة المعدل عند النسبة دي. عند تأكيد واحد بتاخد حوالي 95% من العيّنة، وده معدل عالي؛ وعند 12 تأكيد النسبة بتنزل لـ29% ومعدل أقل بكتير. الرسم هستوجرام للعيّنة، والأخضر هو الجزء اللي بيدخل في هدفك، والخط الذهبي هو المعدل المقترح. وتكلفة معاملة 250 بايت = المعدل × 250.",
      "الفايدة خارج الدرس إنك تفهم إن التقدير بيتغيّر مع الزمن ومع ازدحام الشبكة، وإن دفع رسوم أعلى مش «غباء» — هو شراء احتمال أعلى للوصول بسرعة، وده قرار بيختلف حسب أهمية المعاملة."
    ],
    en: [
      "When a wallet suggests a fee it is not reading the future; it is reading the past. It gathers the fee rates that actually confirmed in recent blocks and finds the rate at which the share you need confirmed within the number of blocks you are willing to wait. Want one confirmation? You pay in the top slice. Happy to wait six blocks? You pay less. The difference is that this is a probability, not a promise.",
      "Think of asking drivers how long the journey takes. The answer \"about twenty minutes\" rests on trips made at this hour before; it is not a guarantee about today. If there is an accident, the estimate is wrong, and that is not the drivers' fault.",
      "On screen there is a sample of six hundred fee rates drawn from a log-normal distribution around 18 satoshis per byte, a declared teaching shape rather than real market data. The slider sets the target number of confirmations, the required percentile is computed as 95 percent minus six points for each extra block of waiting, with a floor of five, and the program takes the rate at that percentile from the sample. One confirmation lands near the 95th percentile, a high rate; twelve confirmations drops to the 29th and a much lower rate. The drawing is a histogram of the sample, green marks the portion that confirms within your target, and the gold line is the suggested rate. The cost of a 250-byte transaction is the rate times 250.",
      "Beyond the lesson, estimates move with time and with network congestion, and paying more is not foolishness. It buys a higher chance of arriving quickly, and how much that is worth depends on what the transaction is for."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختار تأكيد واحد وشوف المعدل المطلوب، بعدين 12 تأكيد وشوف الفرق.',
    en: '<b>Try this:</b> pick one confirmation and see the rate, then twelve, and compare.'
  },
  schematic: true,
  source: { label: 'Bitcoin Core — fee estimation (estimateSmartFee)', url: 'https://github.com/bitcoin/bitcoin/blob/master/src/policy/fees.cpp' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var target = 3;
    // عيّنة معلنة الشكل: 600 معدل رسوم بموزع لوغاريتمي طبيعي حول 18 سات/فB
    var sample = (function () {
      var rnd = BCL.rng(20261226), out = [];
      for (var i = 0; i < 600; i++) {
        var u1 = Math.max(1e-9, rnd()), u2 = rnd();
        var z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        out.push(Math.max(1, Math.exp(Math.log(18) + 0.7 * z)));
      }
      return out.sort(function (a, b) { return a - b; });
    })();
    var mRate = api.metric({ label: { ar: 'المعدل المقترح', en: 'Suggested rate' }, unit: 'sat/vB' });
    var mCost = api.metric({ label: { ar: 'تكلفة معاملة 250B', en: 'Cost for 250 B' }, unit: 'sats' });
    var mPct = api.metric({ label: { ar: 'النسبة المئوية', en: 'Percentile' }, unit: '%' });

    api.ui.slider(api.panel, { label: { ar: 'التأكيدات المستهدفة', en: 'Target confirmations' }, min: 1, max: 12, step: 1, value: target,
      format: function (v) { return v + ' ' + api.t('بلوك', 'blocks'); }, oninput: function (v) { target = v; render(); } });

    function render() {
      // كل ما زاد الانتظار، قلّت النسبة المئوية المطلوبة
      var pct = Math.max(5, Math.round(95 - (target - 1) * 6));
      var idx = Math.min(sample.length - 1, Math.round(sample.length * pct / 100) - 1);
      var rate = sample[idx];
      mRate.set(rate.toFixed(1));
      mCost.set(api.fmt(Math.round(rate * 250)));
      mPct.set(String(pct));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 34, padBot = 36, top = 26;
      // هستوجرام
      var maxRate = sample[sample.length - 1];
      var bins = 40, counts = new Array(bins).fill(0);
      sample.forEach(function (v) { counts[Math.min(bins - 1, Math.floor(v / maxRate * bins))]++; });
      var maxC = Math.max.apply(null, counts);
      var bw = (w - padX * 2) / bins;
      for (var i = 0; i < bins; i++) {
        var bh = (h - top - padBot) * counts[i] / maxC;
        var x = padX + i * bw;
        var inRange = (i + 1) / bins * maxRate <= rate;
        ctx.fillStyle = inRange ? 'rgba(91,217,122,0.55)' : 'rgba(239,100,114,0.35)';
        ctx.fillRect(x, h - padBot - bh, bw - 1, bh);
      }
      // خط المعدل المقترح
      var rx = padX + (rate / maxRate) * (w - padX * 2);
      ctx.strokeStyle = '#f0b429';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx, top); ctx.lineTo(rx, h - padBot); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.font = '700 11px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = '#f0b429';
      ctx.fillText(rate.toFixed(0) + ' sat/vB', rx, top - 6);
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('توزيع معدلات الرسوم في العيّنة — الأخضر بيدخل في التأكيدات المستهدفة', 'Fee-rate distribution in the sample — green confirms within the target'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التقدير مش ضمان: هو «النسبة اللي دخلت فعلًا». عشان كده المحافظ بتقول تقريبي وبتنصح بمعدل أعلى لو المعاملة مهمة.',
      '<b>Takeaway:</b> An estimate is not a guarantee: it is "the share that actually got in". That is why wallets call it approximate and suggest paying more when a transaction matters.'));

    render();
    st.onDraw(function () { render(); });
  }
});
