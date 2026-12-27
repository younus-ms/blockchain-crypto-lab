LAB.define({
  id: 'amm', num: 54, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18c4-2 6-8 8-12M20 6c-4 2-6 8-8 12"/></svg>',
  title: { ar: 'البورصة التلقائية: x × y = k', en: 'Automated market maker: x × y = k' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'بدّل USDC في بركة ETH وشوف السعر الحقيقي، الانزلاق، والفرق عن السعر المعلن.', en: 'Swap USDC into an ETH pool and see the real fill price, the slippage, and the gap from the quoted spot price.' },
  fact: {
    ar: 'البورصة التلقائية بتحفظ ثابت الضرب: رصيد ETH × رصيد USDC = k. لما تشتري ETH، رصيد ETH بيقل وUSDC بيزيد، والسعر بيتحرك مع كل وحدة. مع رسم 0.3%، الكمية الخارجة = (المدخل × 997 × رصيد ETH) ÷ (رصيد USDC × 1000 + المدخل × 997). كل ما الصفقة تكبر، السعر الفعلي يسوأ من السعر المعلن: ده الانزلاق. الحساب هنا حقيقي بنفس صيغة Uniswap v2.',
    en: 'An AMM keeps the product constant: ETH reserve × USDC reserve = k. Buying ETH lowers the ETH reserve and raises the USDC reserve, so the price moves with every unit. With a 0.3% fee the amount out is (in × 997 × ETH reserve) ÷ (USDC reserve × 1000 + in × 997). The bigger the trade, the worse the fill versus the quoted spot price: that is slippage. The computation here is real, using the Uniswap v2 formula.'
  },
  plain: {
    ar: [
      "البورصة التلقائية (AMM) هي عقد بيشتري ويبيع من غير دفتر أوامر. السر في قاعدة واحدة: حاصل ضرب رصيد العملتين ثابت. لو البركة فيها 2 مليون USDC و1000 ETH، فالثابت = 2 مليار. لما حد يشتري ETH ويدفع USDC، رصيد USDC بيزيد ورصيد ETH بيقل، بس حاصل الضرب لازم يفضل قريب من الثابت، فالسعر بيتحرك تلقائيًا. الرسم 0.3% بيتخصم من المدخل قبل الحساب.",
      "تخيّلها زي بائع فاكهة عنده كراتين محددة: كل ما تاخد منه برتقال أكتر، الكراتين اللي عنده بتقل، فسعر الكيلو بيغلى. هو مش بيستغل حد، هو بس بيحافظ على رصيده.",
      "في الشاشة البركة ثابتة عند 2 مليون USDC و1000 ETH، يعني سعر البداية 2000 دولار للـETH. بتحرّك كمية USDC الداخلة، والبرنامج بيحسب الخارج بالمعادلة الحقيقية: (المدخل × 997 × رصيد ETH) ÷ (رصيد USDC × 1000 + المدخل × 997). «سعر التنفيذ» = المدخل ÷ الخارج، و«الانزلاق» = نسبة الفرق بين سعر التنفيذ والسعر اللحظي. عند 10,000 دولار الانزلاق أقل من 1%، وعند 500,000 بيقرب من 20%. الرسم بيوري منحنى الثابت والنقطتين قبل وبعد الصفقة.",
      "الفايدة خارج الدرس إن ده يفسّر ليه الصفقات الكبيرة في العملات الرقمية بتتحرك ضد نفسها: مفيش طرف تاني بياخد الناحية التانية بسعر ثابت. ويفسّر كمان ليه في خيار «أقصى انزلاق» في كل واجهة: إنت بتوافق على سعر قبل التنفيذ، والبركة بتغيّره في اللحظة."
    ],
    en: [
      "An automated market maker is a contract that buys and sells without an order book. The trick is one rule: the product of the two reserves stays constant. With two million USDC and a thousand ETH in the pool, the constant is two billion. When someone buys ETH and pays USDC, the USDC reserve rises and the ETH reserve falls, but the product has to stay near the constant, so the price moves on its own. A 0.3% fee is taken out of the input before the arithmetic.",
      "Think of a fruit seller with a fixed number of crates. The more oranges you take, the fewer he has, so the price per kilo rises. He is not exploiting you, he is protecting his stock.",
      "On screen the pool is fixed at two million USDC and a thousand ETH, a starting price of two thousand dollars per ETH. You move the USDC input and the program computes the output with the real formula: (in × 997 × ETH reserve) ÷ (USDC reserve × 1000 + in × 997). The fill price is input ÷ output, and slippage is the gap between the fill price and the spot price. At ten thousand dollars slippage is under one percent; at five hundred thousand it approaches twenty. The drawing shows the constant-product curve with the points before and after the trade.",
      "Beyond the lesson this explains why large trades in crypto move against themselves: no counterparty takes the other side at a fixed price. It also explains the \"maximum slippage\" field in every interface: you agree a price before execution, and the pool changes it in the moment."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل 10,000 USDC بعدين 500,000 وشوف الانزلاق بيتغيّر إزاي.',
    en: '<b>Try this:</b> swap 10,000 USDC then 500,000 and watch how slippage changes.'
  },
  task: { ar: 'شوف الفرق بين السعر المعلن والسعر اللي اتنفّذت بيه الصفقة.', en: 'See the gap between the quoted price and the price your trade actually got.' },
  schematic: false,
  source: { label: 'Uniswap v2 whitepaper — constant product formula with 0.3% fee', url: 'https://uniswap.org/whitepaper.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var amountIn = 10000;
    var Rx = 2000000, Ry = 1000; // USDC, ETH
    var mOut = api.metric({ label: { ar: 'ETH الخارجة', en: 'ETH out' }, unit: 'ETH' });
    var mFill = api.metric({ label: { ar: 'سعر التنفيذ', en: 'Fill price' }, unit: 'USDC' });
    var mSlip = api.metric({ label: { ar: 'الانزلاق', en: 'Slippage' }, unit: '%' });

    api.ui.slider(api.panel, { label: { ar: 'USDC الداخلة', en: 'USDC in' }, min: 100, max: 800000, step: 100, value: 10000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { amountIn = v; calc(); } });

    function calc() {
      var inWithFee = amountIn * 997;
      var out = (inWithFee * Ry) / (Rx * 1000 + inWithFee);
      var spot = Rx / Ry;
      var fill = amountIn / out;
      var slip = (fill / spot - 1) * 100;
      mOut.set(out.toFixed(3));
      mFill.set(fill.toFixed(2));
      mSlip.set(slip.toFixed(2));
      draw(out, spot, fill, slip);
    }

    function draw(out, spot, fill, slip) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 34, plotW = w - padX * 2, plotH = h - 90;
      // منحنى k: y = k/x مع نطاق عرضي حوالين الرصيد الحالي
      var k = Rx * Ry;
      var xmin = Rx * 0.55, xmax = Rx * 1.6;
      var yAt = function (x) { return k / x; };
      var ymax = yAt(xmin) * 1.05, ymin = yAt(xmax) * 0.95;
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: xmin, xmax: xmax, ymin: ymin, ymax: ymax });
      window.LAB.curve(ctx, P, yAt, 'rgba(120,190,255,0.85)', 2);
      // النقطة الحالية والنقطة بعد الصفقة
      var afterX = Rx + amountIn, afterY = k / afterX;
      function dot(x, y, color) {
        ctx.beginPath(); ctx.arc(P.X(x), P.Y(y), 5, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill();
      }
      dot(Rx, Ry, '#5bd97a');
      dot(afterX, afterY, '#ffce78');
      ctx.strokeStyle = 'rgba(255,206,120,0.7)';
      ctx.beginPath(); ctx.moveTo(P.X(Rx), P.Y(Ry)); ctx.lineTo(P.X(afterX), P.Y(afterY)); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('رصيد USDC ←', 'USDC reserve →'), padX + plotW - 90, h - 46);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('↑ رصيد ETH', '↑ ETH reserve'), padX + 6, 58);
      // صندوق الأرقام
      ctx.save();
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.font = '600 11px ui-monospace,Menlo,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('spot ' + spot.toFixed(2) + '  ·  fill ' + fill.toFixed(2) + '  ·  slip ' + slip.toFixed(2) + '%', padX, 24);
      ctx.restore();
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> في البورصة التلقائية السعر مش ثابت: هو نتيجة قسمة الرصيدين، وكل صفقة بتحرّكه. الانزلاق مش رسم مخفي، هو رياضيات الثابت k.',
      '<b>Takeaway:</b> In an AMM the price is not fixed: it is the ratio of the reserves, and every trade moves it. Slippage is not a hidden fee, it is the mathematics of constant k.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
