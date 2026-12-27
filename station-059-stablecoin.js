LAB.define({
  id: 'stablecoin-collateral', num: 59, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h5"/></svg>',
  title: { ar: 'العملة المستقرة: نسبة الضمان والبنك اللي بيجري', en: 'Stablecoin: collateral ratio and the bank run' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'عملة مربوطة بالدولار مدعومة بـ ETH: حرّك السعر وشوف نسبة الضمان ولحظة الإفلاس.', en: 'A dollar-pegged coin backed by ETH: move the price and watch the collateral ratio and the moment of insolvency.' },
  fact: {
    ar: 'العملة المستقرة المدعومة بأصل متقلب بتحمل مخاطرة مزدوجة: قيمة الضمان بتتغير، والطلب على الاسترداد بيزيد وقت الخوف. نسبة الضمان = قيمة الضمان ÷ المعروض. لو النسبة نزلت تحت 100%، أول اللي بيستردّ بياخد قيمته كاملة، وآخر اللي في الطابور بياخد أقل: ده سبب «البنك اللي بيجري». الحساب هنا حقيقي: 1,000,000 عملة مدعومة بـ 600 ETH.',
    en: 'A stablecoin backed by a volatile asset carries double risk: the collateral value moves, and redemption demand rises in a panic. The collateral ratio is collateral value ÷ supply. Below 100%, the first redeemers get full value and the last in the queue get less: that is what drives a bank run. The computation here is real: 1,000,000 coins backed by 600 ETH.'
  },
  plain: {
    ar: [
      "العملة المستقرة المضمونة بأصل متقلب زي ETH بتحمل مشكلتين مع بعض: قيمة الضمان بتتحرك، والطلب على الاسترداد بيزيد وقت الخوف. البروتوكول بيحسب نسبة الضمان = قيمة الضمان ÷ المعروض من العملة. لو النسبة فوق 100%، كل حامل يقدر يسترد قيمته كاملة. لو نزلت تحت 100%، اللي بيسترد الأول بياخد قيمته كاملة، واللي في آخر الطابور بياخد أقل — وده اللي بيخلق «البنك اللي بيجري»: كل واحد بيجري يسترد قبل التاني.",
      "تخيّلها زي محل بيبيع قسائم ذهب: كل قسيمة مكتوب عليها «كيلو ذهب»، والمحل عنده ذهب أقل من عدد القسائم. طول ما الناس مصدّقة ومش بتستلم، كل حاجة تمام. أول ما الناس تجري على المحل، اللي بيوصل الأول بياخد، والآخر يلاقي الرف فاضي.",
      "في الشاشة مليون عملة مدعومة بـ600 ETH. عند سعر 2000 دولار، الضمان قيمته 1.2 مليون، فنسبة الضمان 120% (مضمونة). سعر التعادل = مليون ÷ 600 = 1666.67 دولار، وهو مرسوم بخط رأسي. نزّل السعر تحته: النسبة بتقل عن 100%، والعدّاد بيحسب تغطية آخر 10% من الحاملين لو 90% استردوا الأول — وده رقم صادم، لأن اللي بيوصل متأخر بياخد جزء بسيط.",
      "الفايدة خارج الدرس إن «مربوط بالدولار» مش ضمان، هو وعد بآلية. لو الآلية بتعتمد على أصل متقلب بلا زيادة ضمان ولا آلية استقرار، فالربط بيتكسر في أول أزمة سيولة. واللي بيفهم النسبة دي بيعرف يقرا أخبار العملات المستقرة."
    ],
    en: [
      "A stablecoin backed by a volatile asset such as ETH carries two problems at once: the collateral value moves, and redemption demand rises in a panic. The protocol computes a collateral ratio: collateral value ÷ coin supply. Above one hundred percent every holder can redeem full value. Below it, whoever redeems first takes full value and whoever is last in the queue takes less, which is exactly what creates a bank run: everyone rushes to redeem before the next person.",
      "Think of a shop selling gold claim tickets. Each ticket says one kilo of gold, and the shop holds less gold than it has tickets out. As long as people believe and do not come to collect, all is well. The moment they run, whoever arrives first is paid and the last finds the shelf empty.",
      "On screen a million coins are backed by six hundred ETH. At two thousand dollars the collateral is worth 1.2 million, a ratio of 120 percent, fully backed. The break-even price is one million ÷ six hundred = 1,666.67 dollars, drawn as a vertical line. Lower the price below it and the ratio drops under a hundred percent, and the counter computes the coverage of the last ten percent of holders if ninety percent redeemed first, a sobering figure because whoever arrives late gets a small fraction.",
      "Beyond the lesson, \"pegged to the dollar\" is not a guarantee, it is a promise about a mechanism. If the mechanism leans on a volatile asset with no over-collateralisation and no stabilisation tool, the peg breaks in the first liquidity crisis. Understanding this ratio is how you read stablecoin news."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> نزّل السعر لحد ما النسبة توصل 100%، بعدين كمل لتحت وشوف التغطية.',
    en: '<b>Try this:</b> lower the price until the ratio hits 100%, then keep going and watch coverage.'
  },
  task: { ar: 'لاقي سعر ETH اللي عنده العملة بتبقى مضمونة 100%.', en: 'Find the ETH price at which the coin is exactly 100% backed.' },
  schematic: false,
  source: { label: 'MakerDAO docs — collateral ratio and liquidation', url: 'https://docs.makerdao.com/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var supply = 1000000, eth = 600, price = 2000;
    var mCR = api.metric({ label: { ar: 'نسبة الضمان', en: 'Collateral ratio' }, unit: '%' });
    var mBack = api.metric({ label: { ar: 'تغطية آخر 10%', en: 'Coverage of last 10%' }, unit: '$' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });

    api.ui.slider(api.panel, { label: { ar: 'سعر ETH', en: 'ETH price' }, min: 400, max: 4000, step: 10, value: 2000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { price = v; calc(); } });

    function calc() {
      var value = eth * price;
      var cr = value / supply * 100;
      // آخر 10% من الحاملين بيستردّوا بعد ما 90% اخدوا حقهم
      var leftAfter90 = Math.max(0, value - supply * 0.9);
      var back = leftAfter90 / (supply * 0.1) * 100;
      mCR.set(cr.toFixed(1));
      mBack.set(back.toFixed(0) + '%');
      mState.set(cr >= 100 ? api.t('مضمونة', 'fully backed') : api.t('غير مغطاة', 'under-collateralized'));
      draw(cr, back, value);
    }

    function draw(cr, back, value) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, plotW = w - padX * 2, plotH = h - 90;
      var f = function (p) { return eth * p / supply * 100; };
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: 400, xmax: 4000, ymin: 0, ymax: 250 });
      window.LAB.curve(ctx, P, f, 'rgba(120,190,255,0.9)', 2);
      ctx.save(); ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(239,100,114,0.85)';
      ctx.beginPath(); ctx.moveTo(P.X(400), P.Y(100)); ctx.lineTo(P.X(4000), P.Y(100)); ctx.stroke();
      ctx.restore();
      var breakEven = supply / eth;
      ctx.strokeStyle = 'rgba(255,206,120,0.7)';
      ctx.beginPath(); ctx.moveTo(P.X(breakEven), P.Y(0)); ctx.lineTo(P.X(breakEven), P.Y(250)); ctx.stroke();
      ctx.beginPath(); ctx.arc(P.X(price), P.Y(Math.min(cr, 250)), 6, 0, Math.PI * 2);
      ctx.fillStyle = cr >= 100 ? '#5bd97a' : '#ef6472'; ctx.fill();
      ctx.textAlign = 'left';
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('تعادل عند $' + breakEven.toFixed(0), 'break-even at $' + breakEven.toFixed(0)), P.X(breakEven) + 6, 58);
      ctx.fillText(api.t('سعر ETH ←', 'ETH price →'), padX + plotW - 80, h - 30);
      ctx.font = '600 11px ui-monospace,Menlo,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('\u202ACR = ' + cr.toFixed(1) + '%  ·  value = $' + Math.round(value).toLocaleString('en-US'), padX, 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> ربط عملة بأصل متقلب بينقل التقلب للضمان. لو النسبة تحت 100%، الاسترداد بيبقى سباق، واللي بيوصل الأول بياخد أكتر.',
      '<b>Takeaway:</b> Pegging a coin to a volatile asset moves the volatility into the collateral. Below 100%, redemption becomes a race, and whoever arrives first takes more.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
