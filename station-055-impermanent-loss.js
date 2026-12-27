LAB.define({
  id: 'impermanent-loss', num: 55, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 16l5-6 4 3 6-8"/><path d="M4 20h16"/></svg>',
  title: { ar: 'الخسارة غير الدائمة: مقارنة بالاحتفاظ', en: 'Impermanent loss: compared with holding' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'حرّك سعر ETH وشوف قيمة حصتك في البركة مقابل إنك كنت سايب العملتين في محفظتك.', en: 'Move the ETH price and compare your pool share against simply holding both coins.' },
  fact: {
    ar: 'لو حطيت نص ETH ونص USDC في بركة، والبركة بتعيد التوازن مع كل صفقة، فقيمة حصتك = 2 × √(حاصل ضرب الرصيدين). لو سعر ETH اتغيّر بنسبة r، خسارتك مقابل الاحتفاظ = 2√r ÷ (1+r) − 1. الخسارة «غير دائمة» لأنها بترجع لو السعر رجع لنقطته، لكنها بتتحقق لحظة السحب. الحساب هنا حقيقي بنفس الصيغة، ومحسوب على رأس مال 10,000 دولار.',
    en: 'If you put half ETH and half USDC in a pool, and the pool rebalances on every trade, your share value is 2 × √(product of reserves). If the ETH price changes by ratio r, your loss versus holding is 2√r ÷ (1+r) − 1. It is called impermanent because it reverses if the price returns to its starting point, but it is realized the moment you withdraw. The computation here is real, on a 10,000 dollar position.'
  },
  plain: {
    ar: [
      "لما تحط سيولة في بركة، إنت بتحط نص من عملة ونص من التانية، والبركة بتبيع وبتشتري تلقائيًا مع كل صفقة. النتيجة إن حصتك بتعيد التوازن: لو سعر ETH طلع، البركة بتبقى فيها ETH أقل وUSDC أكتر (لأن الناس بتشتري ETH منها)، فحصتك بتبقى فيها ETH أقل مما لو كنت سايبه في محفظتك. الخسارة دي اسمها «غير دائمة» لأنها بتترجع لو السعر رجع، لكنها بتتحقق لحظة السحب.",
      "تخيّلها زي نظام بيبيع السهم الصاعد ويشتري النازل كل يوم أوتوماتيك: بيفضل يبيع الرابح ويجمّع الخسران. النتيجة إن محفظتك بتبقى أقل ربحًا من لو كنت سايب الأصلين زي ما هما.",
      "في الشاشة منزلق لنسبة تغيّر السعر r، والبرنامج بيحسب الخسارة بالمعادلة الحقيقية: 2 × جذر r ÷ (1 + r) − 1. عند r = 1 (السعر ما اتغيّرش) الخسارة صفر. عند r = 1.5 الخسارة حوالي 2%، وعند r = 4 حوالي 20%، وعند r = 0.25 (السعر نزل لربعه) نفس النسبة تقريبًا. العدّادات بتوري قيمة الحصة وقيمة الاحتفاظ على رأس مال 10,000 دولار، والفرق بينهم بالدولار. الرسم بيوري المنحنى كله، وأقصى خسارة عند تحركات كبيرة.",
      "الفايدة خارج الدرس إن «الخسارة غير الدائمة» مش عيب في البروتوكول، هي ثمن السيولة. الرسم اللي بتاخده مقابل توفير السيولة هو اللي بيعوّضها، ولو الرسم مش كفاية (زي ما بيحصل في الأسواق الهادية أو التقلبات العنيفة) الخسارة بتتحول لخسارة حقيقية."
    ],
    en: [
      "When you provide liquidity to a pool you deposit half in one coin and half in the other, and the pool trades automatically on every swap. Your share therefore rebalances: if the ETH price rises, the pool ends up holding less ETH and more USDC because people buy ETH from it, so your share holds less ETH than if you had simply kept it in a wallet. That loss is called impermanent because it reverses if the price returns to its starting point, but it is realized the moment you withdraw.",
      "Think of a system that automatically sells the rising asset and buys the falling one every day. It keeps selling the winner and accumulating the loser, so your portfolio ends up worth less than if you had left both assets untouched.",
      "On screen a slider sets the price ratio r and the program applies the real formula: 2 × √r ÷ (1 + r) − 1. At r = 1, no price change, the loss is zero. At r = 1.5 it is about two percent, at r = 4 about twenty percent, and at r = 0.25, the price falling to a quarter, roughly the same again. The counters show the value of the share and the value of simply holding, on a ten thousand dollar position, and the dollar gap between them. The drawing plots the whole curve.",
      "Beyond the lesson, impermanent loss is not a protocol defect, it is the price of providing liquidity. The fees you earn are what offset it, and when fees are thin, as in quiet markets or violent swings, the loss becomes a real one."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلي r = 4 (السعر اتضاعف أربع مرات) وشوف الخسارة، بعدين r = 1 (مفيش خسارة).',
    en: '<b>Try this:</b> set r = 4 (price quadrupled) and see the loss, then r = 1 (no loss).'
  },
  task: { ar: 'لاقي نسبة تغيّر السعر اللي عندها الخسارة أكبر.', en: 'Find the price change where the loss is largest.' },
  schematic: false,
  source: { label: 'Uniswap v2 — impermanent loss derivation (2√r/(1+r) − 1)', url: 'https://docs.uniswap.org/contracts/v2/concepts/advanced-topics/pricing' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var r = 2, capital = 10000;
    var mLoss = api.metric({ label: { ar: 'الخسارة مقابل الاحتفاظ', en: 'Loss vs holding' }, unit: '%' });
    var mPool = api.metric({ label: { ar: 'قيمة الحصة', en: 'Pool value' }, unit: '$' });
    var mHold = api.metric({ label: { ar: 'قيمة الاحتفاظ', en: 'Holding value' }, unit: '$' });

    api.ui.slider(api.panel, { label: { ar: 'نسبة تغيّر سعر ETH (r)', en: 'ETH price ratio (r)' }, min: 0.1, max: 5, step: 0.05, value: 2, format: function (v) { return '×' + v.toFixed(2); }, oninput: function (v) { r = v; calc(); } });

    function calc() {
      var il = 2 * Math.sqrt(r) / (1 + r) - 1;
      // قيمة الحصة: نص رأس المال ETH ونص USDC، السعر يتحرك بنسبة r
      var pool = capital * Math.sqrt(r);
      var hold = capital * (0.5 + 0.5 * r);
      mLoss.set((il * 100).toFixed(2));
      mPool.set(pool.toFixed(0));
      mHold.set(hold.toFixed(0));
      draw(il, pool, hold);
    }

    function draw(il, pool, hold) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, plotW = w - padX * 2, plotH = h - 80;
      var f = function (x) { return (2 * Math.sqrt(x) / (1 + x) - 1) * 100; };
      var P = window.LAB.plot(ctx, { x: padX, y: 36, w: plotW, h: plotH, xmin: 0.1, xmax: 5, ymin: -30, ymax: 2 });
      window.LAB.curve(ctx, P, f, 'rgba(255,140,150,0.9)', 2);
      // النقطة الحالية
      ctx.beginPath();
      ctx.arc(P.X(r), P.Y(f(r) < -30 ? -30 : f(r)), 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffce78'; ctx.fill();
      // خط الصفر
      ctx.strokeStyle = 'rgba(160,185,215,0.35)';
      ctx.beginPath(); ctx.moveTo(P.X(0.1), P.Y(0)); ctx.lineTo(P.X(5), P.Y(0)); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('نسبة السعر r ←', 'price ratio r →'), padX + plotW - 100, h - 30);
      ctx.fillText(api.t('الخسارة % ↓', 'loss % ↓'), padX - 26, 52);
      ctx.font = '600 11px ui-monospace,Menlo,monospace';
      ctx.fillStyle = '#ff9aa4';
      ctx.fillText('\u202AIL(' + r.toFixed(2) + ') = ' + (il * 100).toFixed(2) + '%', padX, 24);
      ctx.fillStyle = 'rgba(190,210,235,0.9)';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillText(api.t('الحصة: $' + pool.toFixed(0) + '  ·  الاحتفاظ: $' + hold.toFixed(0) + '  ·  الفرق: $' + (pool - hold).toFixed(0), 'Pool: $' + pool.toFixed(0) + '  ·  Hold: $' + hold.toFixed(0) + '  ·  Gap: $' + (pool - hold).toFixed(0)), padX, 42);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الخسارة غير الدائمة ثمن السيولة: البركة بتبيع الرمز اللي سعره بيطلع وبتشتري اللي سعره بينزل. الرسم (fees) هو اللي بيعوّضها، ولو مش كفاية تبقى خسارة حقيقية.',
      '<b>Takeaway:</b> Impermanent loss is the price of providing liquidity: the pool sells the coin that rises and buys the one that falls. Fees are what offset it, and if they do not, the loss becomes real.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
