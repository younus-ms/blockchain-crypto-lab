LAB.define({
  id: 'pow-energy', num: 15, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/></svg>',
  title: { ar: 'طاقة التعدين: من الهاش للكيلوواط', en: 'Mining energy: from hashes to kilowatts' },
  subtitle: { ar: 'التكلفة', en: 'Cost' },
  card: { ar: 'حدّد الهاش والكفاءة وسعر الكهرباء، وشوف الطاقة والقدرة والتكلفة اليومية لكل بلوك.', en: 'Set hash rate, efficiency and power price, and read the power draw, energy per block and daily cost.' },
  fact: {
    ar: 'العلاقة مباشرة: القدرة (واط) = الهاش/ثانية × الكفاءة (جول لكل تيراهاش) ÷ 10¹². الطاقة لكل بلوك = القدرة × الزمن بين البلوكات. الأرقام الحقيقية في السوق: أجهزة ASIC الحديثة في حدود 15–25 جول/تيراهاش، والكهرباء الصناعية 3–8 سنت/كيلوواط·ساعة. الحساب هنا بوحدات فيزيائية صحيحة، والمدخلات معلنة على الشاشة، ومفيش أرقام مقدَّمة كأنها واقع مؤكد.',
    en: 'The relation is direct: power (W) = hashes/second × efficiency (joules per terahash) ÷ 10¹². Energy per block = power × block interval. Real market figures: modern ASICs sit around 15–25 J/TH, and industrial power costs 3–8 cents/kWh. The arithmetic here uses correct physical units, the inputs are shown on screen, and nothing is presented as a settled fact.'
  },
  plain: {
    ar: [
      "التعدين شغل بيستهلك كهرباء، والسؤال هنا: قد إيه بالظبط، وإزاي تتحوّل من رقم هاش إلى فاتورة؟ فيه سلسلة تحويل واضحة: الهاش/ثانية بتضربها في كفاءة الجهاز (جول لكل تيراهاش، يعني كام جول من الطاقة عشان تعمل تريليون هاش) وتطلع القدرة بالواط. القدرة دي بتفضل شغالة، فبتضربها في الزمن عشان تطلع الطاقة، والطاقة × سعر الكيلوواط·ساعة = الفلوس.",
      "تخيّلها زي عداد الكهرباء في بيتك: القدرة هي سرعة استهلاك الأجهزة في اللحظة (كيلوواط)، والطاقة هي اللي بيتجمع على العداد وبتدفع فاتورته (كيلوواط·ساعة). جهاز بيسحب 2000 واط لمدة ساعة = 2 كيلوواط·ساعة. نفس الحكاية هنا، بس على مقياس ميجاواط.",
      "الأرقام على الشاشة بتيجي من المعادلة دي حرفيًا: عند 600 إكساهاش/ثانية و22 جول/تيراهاش، القدرة = 600,000 تيراهاش/ثانية × 22 = 13,200 ميجاواط. طاقة البلوك = القدرة × 600 ثانية (زمن البلوك) = حوالي 2.2 مليون كيلوواط·ساعة لكل بلوك، وده رقم ضخم عشان البلوك الواحد بيقعد عشر دقايق والقدرة شغالة طول الوقت. التكلفة اليومية = كيلوواط·ساعة في اليوم × السعر (عند 5 سنت تطلع ملايين الدولارات يوميًا)، والسنوي = نفس الحساب × 365، بيتحوّل لتيراواط·ساعة عشان يبقى رقم مفهوم.",
      "الفايدة خارج الدرس إنك تقدر تحسب تكلفة أمان أي شبكة إثبات عمل بالورقة والقلم، وتقارنها ببدائلها. اللي بيتقال في الإعلام عن «استهلاك البيتكوين للكهرباء» هو الحساب ده بالظبط، بس بمدخلات السوق الحقيقية بدل المنزلقات."
    ],
    en: [
      "Mining consumes electricity, and the question here is how much and how a hash rate turns into a bill. There is a clean chain of conversion: hash rate multiplied by the machine's efficiency, joules per terahash, meaning how many joules it takes to perform a trillion hashes, gives power in watts. That power runs continuously, so multiplying by time gives energy, and energy times the price per kilowatt-hour gives money.",
      "Picture the electricity meter at home. Power is the rate at which the appliances draw right now, in kilowatts; energy is what accumulates on the meter and what you pay for, in kilowatt-hours. A device pulling two thousand watts for an hour uses two kilowatt-hours. The same arithmetic applies here, just at the scale of megawatts.",
      "The figures on screen come straight out of that arithmetic. At 600 exahashes per second and 22 joules per terahash, the power is 600,000 terahashes per second times 22, or 13,200 megawatts. Energy per block is that power times 600 seconds of block time, about 2.2 million kilowatt-hours per block, a vast number because a single block takes ten minutes while the draw never stops. Daily cost is the day's kilowatt-hours times the price, which runs into millions of dollars at five cents, and the yearly figure is the same computation over 365 days, converted to terawatt-hours so the number stays readable.",
      "Outside the classroom this lets you price the security of any proof-of-work chain with paper and a calculator and compare it with alternatives. What the news reports about Bitcoin's electricity use is exactly this computation, run with real market inputs instead of sliders."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد الكفاءة من 30 لـ15 جول/تيراهاش بنفس الهاش: القدرة تنزل للنص بالظبط.',
    en: '<b>Try this:</b> move efficiency from 30 to 15 J/TH at the same hash rate: power halves exactly.'
  },
  schematic: false,
  source: { label: 'Cambridge CBECI — methodology for mining energy estimates', url: 'https://ccaf.io/cbnsi/cbeci/methodology' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var eh = 600, jth = 22, cent = 5;
    var mPow = api.metric({ label: { ar: 'القدرة', en: 'Power draw' }, unit: 'MW' });
    var mBlock = api.metric({ label: { ar: 'طاقة البلوك', en: 'Energy per block' }, unit: 'kWh' });
    var mDay = api.metric({ label: { ar: 'تكلفة يومية', en: 'Daily cost' }, unit: 'USD' });
    var mYear = api.metric({ label: { ar: 'سنويًا', en: 'Yearly' }, unit: 'TWh' });

    api.ui.slider(api.panel, { label: { ar: 'الهاش (إكساهاش/ث)', en: 'Hash rate (EH/s)' }, min: 50, max: 1200, step: 10, value: eh,
      format: function (v) { return '\u2066' + v + ' EH/s\u2069'; }, oninput: function (v) { eh = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'الكفاءة (جول/تيراهاش)', en: 'Efficiency (J/TH)' }, min: 10, max: 60, step: 1, value: jth,
      format: function (v) { return '\u2066' + v + ' J/TH\u2069'; }, oninput: function (v) { jth = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر الكهرباء (سنت/كيلوواط·س)', en: 'Power price (cents/kWh)' }, min: 2, max: 15, step: 1, value: cent,
      format: function (v) { return '\u2066' + v + ' ¢\u2069'; }, oninput: function (v) { cent = v; render(); } });

    function render() {
      var hashes = eh * 1e18;                        // هاش/ثانية
      var watts = hashes / 1e12 * jth;               // جول/ثانية = واط
      var mw = watts / 1e6;
      var blockSec = 600;
      var kwhBlock = (watts * blockSec) / 3.6e6;     // واط·ثانية → كيلوواط·ساعة
      var kwhDay = (watts * 86400) / 3.6e6;
      var costDay = kwhDay * cent / 100;
      var twhYear = (watts * 86400 * 365) / 3.6e6 / 1e9;
      mPow.set(mw.toFixed(1));
      mBlock.set(api.fmt(Math.round(kwhBlock)));
      mDay.set(api.fmt(Math.round(costDay)));
      mYear.set(twhYear.toFixed(1));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 34;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('سلسلة التحويل', 'The conversion chain'), padX, 22);
      var steps = [
        { k: api.t('الهاش', 'hash rate'), v: api.fmt(eh) + ' EH/s', c: '#37d6c2' },
        { k: api.t('× الكفاءة', '× efficiency'), v: api.fmt(jth) + ' J/TH', c: '#9a8cf8' },
        { k: api.t('القدرة', 'power'), v: mw.toFixed(1) + ' MW', c: '#f7b23f' },
        { k: api.t('× الزمن', '× time'), v: '600 s', c: '#4aa8e0' },
        { k: api.t('الطاقة/بلوك', 'energy/block'), v: api.fmt(Math.round(kwhBlock)) + ' kWh', c: '#ef6472' }
      ];
      var bw = Math.min(150, (w - padX * 2 - 40) / steps.length);
      steps.forEach(function (s, i) {
        var x = padX + i * (bw + 10);
        ctx.fillStyle = s.c + '1e';
        ctx.strokeStyle = s.c;
        ctx.fillRect(x, 44, bw, 58);
        ctx.strokeRect(x, 44, bw, 58);
        ctx.textAlign = 'center';
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(180,200,225,0.9)';
        ctx.fillText(s.k, x + bw / 2, 62);
        ctx.font = '700 11px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = s.c;
        ctx.fillText(s.v, x + bw / 2, 84);
      });
      // مقارنة سنوية
      ctx.textAlign = 'left';
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('سنويًا: ' + twhYear.toFixed(1) + ' تيراواط·ساعة — يعني متوسط قدرة ' + mw.toFixed(0) + ' ميجاواط طول السنة.',
        'Per year: ' + twhYear.toFixed(1) + ' TWh — an average draw of ' + mw.toFixed(0) + ' MW all year.'), padX, 140);
      ctx.fillText(api.t('التكلفة اليومية للكهرباء: ' + api.fmt(Math.round(costDay)) + ' دولار، أي ' + api.fmt(Math.round(costDay / 144)) + ' دولار لكل بلوك (144 بلوك/يوم).',
        'Daily electricity cost: $' + api.fmt(Math.round(costDay)) + ', i.e. $' + api.fmt(Math.round(costDay / 144)) + ' per block (144 blocks/day).'), padX, 160);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> تكلفة الأمان في إثبات العمل طاقة حقيقية. تقدر تحسبها بورقة وآلة حاسبة، وده اللي بيخلي مقارنتها بإثبات الحصّة ممكنة.',
      '<b>Takeaway:</b> Security under proof of work costs real energy. You can compute it with a pen and a calculator, which is what makes comparing it with proof of stake possible.'));

    render();
    st.onDraw(function () { render(); });
  }
});
