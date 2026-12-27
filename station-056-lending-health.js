LAB.define({
  id: 'lending-health', num: 56, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12h4l2-5 3 10 2-5h7"/></svg>',
  title: { ar: 'الإقراض: عامل الصحة والتصفية', en: 'Lending: health factor and liquidation' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'حط ضمان ETH، استلف USDC، وحرّك السعر: شوف اللحظة اللي فيها التصفية بتبقى ممكنة.', en: 'Post ETH collateral, borrow USDC, move the price: see the exact point where liquidation becomes possible.' },
  fact: {
    ar: 'بروتوكول الإقراض بيحسب عامل صحة = (قيمة الضمان × نسبة التصفية) ÷ قيمة الدين. طول ما العامل أكبر من 1، المركز آمن. لما ينزل تحت 1، أي حد يقدر يسدد جزء من الدين وياخد من الضمان بخصم. الحساب هنا حقيقي: ضمان 10 ETH، دين 15,000 USDC، نسبة تصفية 82.5%، والسعر متغيّر.',
    en: 'A lending protocol computes a health factor = (collateral value × liquidation threshold) ÷ debt value. While it is above 1 the position is safe. Below 1, anyone may repay part of the debt and take collateral at a discount. The computation here is real: 10 ETH collateral, 15,000 USDC debt, an 82.5% threshold, and a variable price.'
  },
  plain: {
    ar: [
      "في بروتوكولات الإقراض اللامركزية، القرض لازم يبقى مضمون بأصل. البروتوكول بيحسب رقم اسمه «عامل الصحة»: قيمة الضمان × نسبة التصفية ÷ قيمة الدين. طول ما الرقم أكبر من 1، المركز آمن. لما ينزل تحت 1، المركز بيبقى «قابل للتصفية»: أي حد يقدر يسدد جزء من الدين وياخد من الضمان بخصم صغير كمكافأة.",
      "تخيّلها زي قرض بضمان عربية: البنك بيحسب العربية بـ70% من سعرها السوقي، ولو السعر نزل تحت مستوى معين بيطلب ضمان إضافي أو يبيع العربية. هو مش بيستعجلك، هو بيحمي فلوسه.",
      "في الشاشة ضمان 10 إيثيريوم، دين 15,000 USDC، ونسبة تصفية 82.5%. سعر ETH بيتحرك بالمنزلق، والبرنامج بيحسب العامل: 10 × السعر × 0.825 ÷ 15,000. عند سعر 2000 العامل 1.1 (آمن). سعر التصفية = 15,000 ÷ (10 × 0.825) = 1818 دولار، وهو مرسوم بخط رأسي. نزّل السعر تحته: العامل بيقل عن 1، والعدّاد بيقول «قابل للتصفية». الرسم بيوري العامل كدالة في السعر، وخط الخطر عند 1.",
      "الفايدة خارج الدرس إن ده يفسّر ليه الناس بتتصفّى في أسواق سريعة: مش لأن البروتوكول قاسي، لأن الشرط رياضي وبيتحسب في كل ثانية. واللي بيفهم سعر التصفية بتاعه قبل ما يستلف بيعرف مخاطره، واللي ما بيفهمش بيتفاجئ."
    ],
    en: [
      "In decentralised lending protocols a loan has to be secured by an asset. The protocol computes a figure called the health factor: collateral value × liquidation threshold ÷ debt value. While it stays above one the position is safe. Once it drops below one the position becomes liquidatable, meaning anyone may repay part of the debt and take collateral at a small discount as a reward.",
      "Think of a car loan where the bank values the car at seventy percent of its market price. If the price falls below a certain level the bank asks for more collateral or sells the car. It is not being harsh, it is protecting its money.",
      "On screen the collateral is ten ether, the debt fifteen thousand USDC and the liquidation threshold 82.5 percent. The ETH price moves with a slider and the program computes the factor: 10 × price × 0.825 ÷ 15,000. At two thousand dollars the factor is 1.1, safe. The liquidation price is 15,000 ÷ (10 × 0.825) = 1,818 dollars, drawn as a vertical line. Drop the price below it and the factor falls under one and the counter reads liquidatable. The drawing plots the factor against price with the danger line at one.",
      "Beyond the lesson this explains why people get liquidated in fast markets. Not because the protocol is cruel, but because the condition is arithmetic and it is evaluated continuously. Anyone who works out their liquidation price before borrowing knows their risk, and anyone who does not is surprised."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> نزّل السعر لحد ما العامل يوصل 1، وقارن مع سعر التصفية المحسوب.',
    en: '<b>Try this:</b> lower the price until the factor hits 1 and compare with the computed liquidation price.'
  },
  task: { ar: 'لاقي سعر ETH اللي عنده المركز بيتصفّى.', en: 'Find the ETH price at which the position gets liquidated.' },
  schematic: false,
  source: { label: 'Aave docs — health factor and liquidation threshold', url: 'https://docs.aave.com/risk/asset-risk/risk-parameters' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var collateral = 10, debt = 15000, thr = 0.825, price = 2000;
    var mHF = api.metric({ label: { ar: 'عامل الصحة', en: 'Health factor' } });
    var mLiq = api.metric({ label: { ar: 'سعر التصفية', en: 'Liquidation price' }, unit: '$' });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });

    api.ui.slider(api.panel, { label: { ar: 'سعر ETH', en: 'ETH price' }, min: 800, max: 4000, step: 10, value: 2000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { price = v; calc(); } });

    function calc() {
      var hf = collateral * price * thr / debt;
      var liqPrice = debt / (collateral * thr);
      mHF.set(hf.toFixed(3));
      mLiq.set('$' + liqPrice.toFixed(0));
      mState.set(hf >= 1 ? api.t('آمن', 'safe') : api.t('قابل للتصفية', 'liquidatable'));
      draw(hf, liqPrice);
    }

    function draw(hf, liqPrice) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 44, plotW = w - padX * 2, plotH = h - 84;
      var f = function (p) { return collateral * p * thr / debt; };
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: 800, xmax: 4000, ymin: 0, ymax: 2.4 });
      window.LAB.curve(ctx, P, f, 'rgba(120,190,255,0.9)', 2);
      // خط الخطر عند 1
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(239,100,114,0.8)';
      ctx.beginPath(); ctx.moveTo(P.X(800), P.Y(1)); ctx.lineTo(P.X(4000), P.Y(1)); ctx.stroke();
      ctx.restore();
      // النقطة الحالية
      ctx.beginPath(); ctx.arc(P.X(price), P.Y(Math.min(hf, 2.4)), 6, 0, Math.PI * 2);
      ctx.fillStyle = hf >= 1 ? '#5bd97a' : '#ef6472'; ctx.fill();
      // خط سعر التصفية
      ctx.strokeStyle = 'rgba(255,206,120,0.75)';
      ctx.beginPath(); ctx.moveTo(P.X(liqPrice), P.Y(0)); ctx.lineTo(P.X(liqPrice), P.Y(2.4)); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('سعر التصفية', 'liquidation price'), P.X(liqPrice) + 6, 56);
      ctx.fillText(api.t('عامل الصحة = 1', 'health factor = 1'), P.X(3800) - 100, P.Y(1) - 6);
      ctx.fillText(api.t('سعر ETH ←', 'ETH price →'), padX + plotW - 80, h - 30);
      ctx.font = '600 11px ui-monospace,Menlo,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('\u202AHF = ' + hf.toFixed(3), padX, 24);
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('الحساب: 10 ETH × السعر × 0.825 ÷ 15,000', 'Formula: 10 ETH × price × 0.825 ÷ 15,000'), padX + 160, 24);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التصفية مش عقوبة: هي شرط رياضي في العقد. سعر التصفية بيتحسب من الدين ونسبة الضمان، وكل ما الضمان أقل والتزام أكثر، المركز أقرب للخطر.',
      '<b>Takeaway:</b> Liquidation is not a punishment: it is a mathematical condition in the contract. The liquidation price follows from the debt and the collateral ratio, and thinner collateral means a position closer to danger.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
