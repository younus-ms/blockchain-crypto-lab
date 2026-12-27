LAB.define({
  id: 'issuance', num: 96, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18c3 0 4-12 8-12s5 12 8 12"/></svg>',
  title: { ar: 'الإصدار: تنصيف مقابل اقتراب من حد', en: 'Issuance: halving versus approaching a cap' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'قارن إصدار بيتنصّف كل 4 سنين بإصدار بيقل تدريجيًا لحد ثابت. احسب المعروض بعد سنين.', en: 'Compare issuance that halves every four years with issuance that declines toward a fixed tail. Compute supply after N years.' },
  fact: {
    ar: 'بيتكوين: المكافأة بتتنصّف كل 210,000 بلوك (حوالي 4 سنين)، والمجموع بيتقارب لـ 21 مليون. إيثيريوم بعد التحول لإثبات الحصة: الإصدار صغير وبيتحدد بالتحققين، وفيه حرق جزء من الرسوم. الحساب هنا حقيقي: متسلسلة هندسية للتنصيف، ومعدل سنوي بسيط لإيثيريوم. المدخلات كلها من المنزلقات.',
    en: 'Bitcoin: the reward halves every 210,000 blocks (about four years), and the total converges to 21 million. Ethereum after the move to proof of stake: issuance is small, set by validators, with part of the fees burned. The computation here is real: a geometric series for halving, and a simple annual rate for Ethereum. All inputs come from the sliders.'
  },
  plain: {
    ar: [
      "الإصدار هو عدد العملات الجديدة اللي بتدخل الوجود في كل بلوك، وهو في الحقيقة سياسة نقدية مكتوبة في الكود. بيتكوين بتبدأ بمكافأة 50 بيتكوين لكل بلوك، وبتتنصّف كل 210,000 بلوك (حوالي 4 سنين): 25، بعدها 12.5، وهكذا. المجموع بيقرب من 21 مليون، لكن الرقم ده مش ثابت مكتوب في الكود: هو نتيجة جمع المتسلسلة.",
      "تخيّلها زي كيكة بتتقطع بالطريقة دي: نص، وبعدها ربع، وبعدها ثمن، وكل مرة بتاخد نص اللي فاضل. مجموع القطع بيقرب من الكيكة كلها وما بيوصلهاش، ومهما قطعت مدة أطول مش هتطلع كيكة تانية.",
      "في الشاشة سلايدر للسنين وسلايدر لزمن البلوك. الحساب بيمشي عصر بعصر: بيحسب كام بلوك في السنة (365×24×3600 ÷ زمن البلوك)، ويجمع بلوكات كل عصر مضروبين في مكافأته، ولما يوصل للعصر اللي إحنا جواه بيحسب الجزء المتبقي بالنسبة. العدادات بتوري المعروض بالمليون والمكافأة الحالية، والمنحنى بيرسم المعروض مع السنين لحد سقف 21. على 40 سنة وزمن بلوك 600 ثانية بتطلع حوالي 20.4 مليون، والمكافأة الحالية بتبقى أجزاء من البيتكوين. وفي المقابل النموذج التاني بيحسب إيثيريوم بمعدل سنوي بسيط (0.5% نمو) — نمو مستمر صغير، من غير سقف، وهو نموذج تعليمي مش رقم السلسلة الحقيقي.",
      "الفايدة خارج الدرس إن سؤال «كام عملة في النهاية؟» ليه إجابة مختلفة حسب التصميم، وإن الأرقام دي بتتحسب مش بتتقال. السياسة النقدية بقيت كود مفتوح تقدر تحسبه بنفسك بدل ما تسمع وعد."
    ],
    en: [
      "Issuance is the number of new coins entering existence per block, and it is really a monetary policy written in code. Bitcoin starts at fifty coins per block and halves every 210,000 blocks, roughly four years: twenty-five, then 12.5, and so on. The total approaches twenty-one million, but that number is not a constant in the code: it is the sum of a series.",
      "Think of a cake cut this way: a half, then a quarter, then an eighth, each time taking half of what is left. The pieces add up towards the whole cake without ever reaching it, and however long you keep cutting you never get a second cake.",
      "On screen there is a slider for years and one for block time. The arithmetic walks era by era: it computes blocks per year (365 times 24 times 3600 divided by block time), sums each era's blocks times its reward, and for the era we are currently inside it counts the remaining fraction of a year. The counters show supply in millions and the current reward, and the curve plots supply against years up to a ceiling of twenty-one. At forty years and a 600-second block time it comes to about 20.4 million, and the current reward is a small fraction of a coin. By contrast the second model computes Ethereum at a simple annual rate, 0.5% growth: small permanent growth with no cap, and it is a teaching model rather than the real chain's number.",
      "Beyond the lesson, \"how many coins will there ever be?\" has a different answer in each design, and those numbers are computed, not asserted. Monetary policy became open code you can work out for yourself instead of a promise you take on trust."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد السنين وشوف الفرق بين النموذجين بيكبر إزاي.',
    en: 'Add years and watch the gap between the two models grow.'
  },
  task: { ar: 'احسب المعروض بعد 40 سنة في النموذجين.', en: 'Compute supply after 40 years in both models.' },
  schematic: false,
  source: { label: 'Bitcoin — controlled supply (halving every 210,000 blocks)', url: 'https://en.bitcoin.it/wiki/Controlled_supply' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var years = 40, blockSec = 600, reward0 = 50, interval = 210000;
    var mBtc = api.metric({ label: { ar: 'معروض بيتكوين', en: 'Bitcoin supply' }, unit: 'M' });
    var mEth = api.metric({ label: { ar: 'معروض إيثيريوم (نموذجي)', en: 'Ethereum supply (model)' }, unit: 'M' });
    var mReward = api.metric({ label: { ar: 'المكافأة الحالية', en: 'Current reward' }, unit: 'BTC' });

    api.ui.slider(api.panel, { label: { ar: 'سنين', en: 'Years' }, min: 1, max: 60, step: 1, value: 40, oninput: function (v) { years = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'زمن البلوك (ثانية)', en: 'Block time (s)' }, min: 60, max: 900, step: 30, value: 600, oninput: function (v) { blockSec = v; calc(); } });

    function calc() {
      var blocksPerYear = 365 * 24 * 3600 / blockSec;
      var total = 0, reward = reward0;
      var halvings = 0, blocksLeft = 0;
      // متسلسلة هندسية: مجموع كل المكافآت
      for (var h = 0; h < 64; h++) {
        var blocksInEra = interval;
        var eraYears = blocksInEra / blocksPerYear;
        if (halvings + eraYears <= years) { total += blocksInEra * reward; halvings += eraYears; reward /= 2; }
        else {
          var leftYears = years - halvings;
          total += leftYears * blocksPerYear * reward;
          break;
        }
      }
      var currentReward = reward0 / Math.pow(2, Math.floor(years * blocksPerYear / interval));
      // إيثيريوم: إصدار سنوي ثابت صغير (نموذج 0.5% من المعروض) — مُعلَّم كنموذج
      var eth = 120 * Math.pow(1.005, years);
      mBtc.set((total / 1e6).toFixed(2));
      mEth.set(eth.toFixed(1));
      mReward.set(currentReward.toFixed(4));
      draw(total, eth, blocksPerYear);
    }

    function draw(total, eth, blocksPerYear) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 44, plotW = w - padX * 2, plotH = h - 84;
      var f = function (yy) {
        var t = 0, rw = reward0, acc = 0;
        for (var k = 0; k < 64; k++) {
          var eraYears = interval / blocksPerYear;
          if (acc + eraYears <= yy) { t += interval * rw; acc += eraYears; rw /= 2; }
          else { t += (yy - acc) * blocksPerYear * rw; break; }
        }
        return t / 1e6;
      };
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: 0, xmax: 60, ymin: 0, ymax: 21 });
      window.LAB.curve(ctx, P, f, 'rgba(255,206,120,0.9)', 2);
      ctx.beginPath(); ctx.arc(P.X(years), P.Y(Math.min(21, f(years))), 6, 0, Math.PI * 2);
      ctx.fillStyle = '#5bd97a'; ctx.fill();
      ctx.textAlign = 'left';
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('سنين ←', 'years →'), padX + plotW - 60, h - 30);
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '600 10.5px ui-monospace,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('supply(' + years + 'y) = ' + f(years).toFixed(2) + 'M BTC', padX, 24);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('المتسلسلة بتقارب: كل تنصيف بيضيف أقل. السقف مش رقم مكتوب في الكود، هو نتيجة المتسلسلة.', 'The series converges: each halving adds less. The cap is not a constant in the code, it is the sum of the series.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الإصدار سياسة نقدية مكتوبة في كود. التنصيف بيخلي المعروض يتقارب، والإصدار الثابت بيدّي تضخم مستمر صغير.',
      '<b>Takeaway:</b> Issuance is monetary policy written in code. Halving makes supply converge, a fixed rate gives small permanent inflation.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
