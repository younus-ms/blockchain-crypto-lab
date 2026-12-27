LAB.define({
  id: 'mev-sandwich', num: 61, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h16"/></svg>',
  title: { ar: 'ساندويتش MEV: بائع بيشتري قبلك', en: 'MEV sandwich: a buyer jumps ahead of you' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'معاملتك في الطابور. حد شافها، اشترى قبلك، خلّى سعرك أسوأ، وباع بعدك.', en: 'Your swap sits in the mempool. Someone sees it, buys before you, makes your price worse, and sells after you.' },
  fact: {
    ar: 'قبل ما المعاملة تدخل بلوك، هي مكشوفة في الطابور (mempool). منادي البلوك (أو بوت) يقدر يحط صفقة شراء قبلك، فترفع السعر عليك، بعدين صفقة بيع بعدك تستفيد من السعر اللي دفعته أنت. اسمه ساندويتش. خسارتك = فرق السعر اللي دفعته زيادة، وربحه = نفس الفرق تقريبًا ناقص الرسوم. الحساب هنا حقيقي بصيغة x×y=k مع رسم 0.3%.',
    en: 'Before a transaction enters a block it is visible in the mempool. A block builder (or bot) can place a buy in front of yours, pushing the price up on you, then a sell behind you that profits from the price you paid. It is called a sandwich. Your loss is the extra price you paid; their profit is roughly that same amount minus fees. The computation here is real with the x×y=k formula and a 0.3% fee.'
  },
  plain: {
    ar: [
      "MEV معناها «القيمة القصوى اللي ممكن يستخرجها اللي بيرتّب البلوك». قبل ما معاملتك تدخل بلوك، هي مكشوفة في الطابور العام (الميمبول) لكل الناس. اللي بيرتّب البلوك — أو بوت مراقب — يقدر يشوف إنك رايح تشتري مبلغ كبير من عملة في بركة، فيحط قدامك صفقة شراء بنفس العملة، فترفع السعر، بعدين يحط بعدك صفقة بيع. النتيجة إنك بتشتري بسعر أسوأ، وهو بيكسب الفرق.",
      "تخيّلها زي ما تقف في طابور فرن والناس عارفة إنك رايح تشتري آخر كمية: واحد يزق قدامك، يشتري الكمية كلها، وبعدها يبيعهالك بسعر أعلى. هو ما كسرش القانون، هو بس عرف طلبك قبلك.",
      "في الشاشة بركة 2 مليون USDC و1000 ETH، ومعاملتك مبلغ USDC بتحركه بالمنزلق. البرنامج بيحسب سيناريوهين: صفقتك لوحدها، وصفقتك بعد ما المهاجم يشتري بمبلغ هو كمان بيحدده منزلق. الفرق في كمية ETH اللي بتاخدها هو خسارتك، وربح المهاجم = اللي قبضه لما باع ناقص اللي دفعه. عند 20,000 دولار مع مهاجم بـ60,000، الفرق واضح؛ ولو المهاجم صغّر حجمه، الربح بيقل لأن الرسوم 0.3% على كل صفقة بتاكل جزء.",
      "الفايدة خارج الدرس إن ده يفسّر ليه في كل واجهة تداول خانة «أقصى انزلاق»: لو حددت رقم ضيق، الساندويتش بيترفض بدل ما يمرّ. ويفسّر كمان ليه الناس بتدفع لمسارات معاملات خاصة (private mempool) — عشان معاملتهم ما تبقاش مكشوفة في الطابور."
    ],
    en: [
      "MEV means the maximum value whoever orders the block can extract. Before your transaction enters a block it sits in the public queue, the mempool, visible to everyone. Whoever builds the block, or a bot watching, can see that you are about to buy a large amount of a token in a pool, so it places a buy of the same token ahead of you, pushing the price up, and a sell behind you. You end up buying at a worse price and it keeps the difference.",
      "Think of queueing at a bakery where everyone knows you are about to buy the last batch. Someone pushes in front, buys the lot, and then sells it to you at a higher price. They broke no law, they simply learned your order before you placed it.",
      "On screen the pool holds two million USDC and a thousand ETH, and your swap is an amount of USDC set by a slider. The program computes two scenarios: your trade alone, and your trade after the attacker buys an amount you also set. The difference in the ETH you receive is your loss, and the attacker's profit is what it took when selling minus what it paid. At twenty thousand dollars with a sixty thousand dollar attacker the gap is plain; shrink the attacker and the profit falls because the 0.3% fee on each leg eats into it.",
      "Beyond the lesson this explains the \"maximum slippage\" field in every trading interface. Set it tight and the sandwich is rejected rather than executed. It also explains why people pay for private transaction paths: so their order is not visible in the public queue."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر حجم معاملتك وشوف الخسارة بتزيد إزاي، بعدين صغّرها.',
    en: '<b>Try this:</b> grow your swap size and watch your loss grow, then shrink it.'
  },
  task: { ar: 'شوف الفرق بين تنفيذ معاملتك لوحدها وبين تنفيذها بعد ساندويتش.', en: 'Compare your fill alone versus your fill behind a sandwich.' },
  schematic: false,
  source: { label: 'Ethereum.org — MEV (maximal extractable value)', url: 'https://ethereum.org/en/developers/docs/mev/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var Rx = 2000000, Ry = 1000, k = Rx * Ry;
    var victim = 20000, attacker = 60000;
    var mLoss = api.metric({ label: { ar: 'خسارة الضحية', en: 'Victim loss' }, unit: '$' });
    var mProfit = api.metric({ label: { ar: 'ربح المهاجم', en: 'Attacker profit' }, unit: '$' });
    var mFill = api.metric({ label: { ar: 'سعر تنفيذك', en: 'Your fill price' }, unit: '$' });

    api.ui.slider(api.panel, { label: { ar: 'معاملتك (USDC)', en: 'Your swap (USDC)' }, min: 1000, max: 200000, step: 1000, value: 20000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { victim = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'حجم المهاجم (USDC)', en: 'Attacker size (USDC)' }, min: 0, max: 300000, step: 5000, value: 60000, format: function (v) { return v.toLocaleString('en-US'); }, oninput: function (v) { attacker = v; calc(); } });

    function out(x, y, amtIn) { var f = amtIn * 997; return (f * y) / (x * 1000 + f); }

    function calc() {
      // 1) من غير مهاجم
      var clean = out(Rx, Ry, victim);
      // 2) المهاجم بيشتري الأول
      var aEth = out(Rx, Ry, attacker);
      var Rx1 = Rx + attacker, Ry1 = Ry - aEth;
      // 3) ضحيتك بعدين
      var vEth = out(Rx1, Ry1, victim);
      var Rx2 = Rx1 + victim, Ry2 = Ry1 - vEth;
      // 4) المهاجم بيبيع اللي اشتراه
      // البيع في الاتجاه المعاكس: داخل ETH، خارج USDC
      var back = (aEth * 997 * Rx2) / (Ry2 * 1000 + aEth * 997);
      var profit = back - attacker;
      var loss = (clean - vEth) * (Rx / Ry);
      mFill.set((victim / vEth).toFixed(2));
      mLoss.set(loss.toFixed(0));
      mProfit.set(profit.toFixed(0));
      draw(clean, vEth, profit, loss);
    }

    function draw(clean, vEth, profit, loss) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('الترتيب داخل البلوك', 'Order inside the block'), padX, 24);
      var rows = [
        [api.t('1) المهاجم يشتري ' + attacker.toLocaleString('en-US') + ' USDC', '1) attacker buys ' + attacker.toLocaleString('en-US') + ' USDC'), attacker > 0],
        [api.t('2) أنت تشتري ' + victim.toLocaleString('en-US') + ' USDC', '2) you buy ' + victim.toLocaleString('en-US') + ' USDC'), true],
        [api.t('3) المهاجم يبيع', '3) attacker sells'), attacker > 0]
      ];
      rows.forEach(function (r, i) {
        var y = 40 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = r[1] ? (i === 1 ? 'rgba(120,190,255,0.6)' : 'rgba(239,100,114,0.55)') : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(210,225,240,0.95)';
        ctx.fillText(r[0], padX + 10, y + 16);
      });
      // مقارنة الكميتين
      var baseY = h - 40, maxBar = 150;
      var maxV = Math.max(clean, vEth) * 1.1;
      [[api.t('لوحدك', 'alone'), clean, '#5bd97a'], [api.t('بعد الساندويتش', 'sandwiched'), vEth, '#ef6472']].forEach(function (b, i) {
        var bh = (b[1] / maxV) * maxBar;
        var x = padX + 40 + i * 200;
        ctx.fillStyle = b[2];
        ctx.globalAlpha = 0.75;
        ctx.fillRect(x, baseY - bh, 90, bh);
        ctx.globalAlpha = 1;
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(b[1].toFixed(3) + ' ETH', x, baseY - bh - 6);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(b[0], x, baseY + 14);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('الخسارة ≈ $' + loss.toFixed(0) + ' · ربح المهاجم ≈ $' + profit.toFixed(0), 'Loss ≈ $' + loss.toFixed(0) + ' · attacker profit ≈ $' + profit.toFixed(0)), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الساندويتش مش سرقة من العقد: هو ترتيب. الحل حماية الانزلاق (slippage limit) ومسارات خاصة (private mempool) بتخفي المعاملة من الطابور العام.',
      '<b>Takeaway:</b> A sandwich is not theft from a contract: it is ordering. The defence is a tight slippage limit, and private transaction paths that hide your swap from the public mempool.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
