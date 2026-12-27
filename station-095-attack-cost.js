LAB.define({
  id: 'attack-cost', num: 95, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v4M12 17v4M5 8l14 8M19 8L5 16"/><circle cx="12" cy="12" r="3"/></svg>',
  title: { ar: 'جدول تكلفة الهجمات: مين بيدفع كام', en: 'Attack cost table: who pays what' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'قارن تكلفة 4 هجمات من أرقامك أنت: هاش، حصة، جسر، وعمق إعادة التنظيم.', en: 'Compare the cost of four attacks from your own numbers: hash, stake, bridge, and reorg depth.' },
  fact: {
    ar: 'كل نموذج إجماع بيسعّر الهجوم بطريقة مختلفة: إثبات الشغل بيسعّر الوقت والكهرباء، إثبات الحصة بيسعّر رأس المال المعرض للتغريم، الجسور بتسعّر قيمة الأصل المحبوس، وإعادة التنظيم بتسعّر احتمال اللحاق. الأرقام هنا كلها من مدخلاتك (سعر الهاش، سعر العملة، قيمة الجسر) والحساب بيجمعها. مفيش رقم سوق محفوظ، والغرض إنك تشوف الفرق في الشكل مش في رقم معيّن.',
    en: 'Each consensus model prices attacks differently: proof of work prices time and power, proof of stake prices capital exposed to slashing, bridges price the locked asset, and reorgs price the chance of catching up. Every number here comes from your inputs (hash price, coin price, bridge value) and the totals are computed. No stored market figure: the point is to see the shape of the difference, not one specific number.'
  },
  plain: {
    ar: [
      "كل نموذج أمان بيسعّر الهجوم بطريقة مختلفة، عشان كل واحد بيحمي حاجة تانية. إثبات الشغل بيحمي الشبكة بالطاقة والوقت: مهاجم لازم يشتري هاش وكمبيوترات وكهربا. إثبات الحصة بيحميها برأس المال: لازم يشتري حصة كبيرة من العملة، وهي معرّضة للتغريم والحرق لو حاول. والجسر بيحمي أصل محبوس، فتكلفة سرقته بتتحدد بقيمة اللي محبوس، مش بحجم الشبكة.",
      "تخيّلها زي ما تقارن تكلفة اقتحام بيتين: بيت في حي كله كاميرات وحراس، وبيت ضاحية بابه بمفتاح واحد. اللي بيحدد التكلفة هو نوع البيت مش الشارع اللي جنبه.",
      "في الشاشة ثلاثة سلايدرين بتحدد سعر الهاش، سعر العملة، وقيمة الجسر. الحساب بيبني رقمين منهم: تكلفة يوم واحد بنسبة 51% من الشغل = سعر الهاش × 0.51، وتكلفة حصة 33% = المعروض (120 مليون) × 0.33 × سعر العملة. الرسم بيحط الثلاثة أعمدة على نفس المقياس عشان تشوف الفرق في الحجم. على الأرقام الافتراضية: حوالي 31 دولار لليوم، وحوالي 79 مليار دولار للحصة، و50 مليون للجسر — وده بيوضح إن الأرقام مش متقارنة أصلًا في نفس الساحة.",
      "الفايدة خارج الدرس إن «الشبكة آمنة» جملة ناقصة: لازم تسأل آمنة ضد إيه وبكام. والشكل الأهم إن تكلفة الشغل والحصة بتزيد مع نمو الشبكة، بينما الجسور بتفضل بتتحسب بقيمة الفلوس اللي جواها، وده اللي خلاها الهدف الأغلى في السنين الأخيرة."
    ],
    en: [
      "Each security model prices attacks differently, because each one protects something else. Proof of work protects the network with energy and time: an attacker must buy hashpower, machines and electricity. Proof of stake protects it with capital: the attacker must buy a large share of the coin, and that share is exposed to slashing and burning if they try. A bridge protects a locked asset, so the cost of robbing it is set by the value locked there, not by the size of the network.",
      "Think of comparing the cost of breaking into two houses: one in a neighbourhood of cameras and guards, one in the suburbs with a single lock on the door. The price is set by the kind of house, not by the street next to it.",
      "On screen three sliders set the hash price, the coin price and the bridge value. The arithmetic builds two figures from them: the cost of one day at 51% of the work, hash price times 0.51, and the cost of a 33% stake, supply of 120 million times 0.33 times the coin price. The chart puts all three bars on one scale so you see the difference in size. At the defaults: about $31 for a day, about $79 billion for the stake, and $50 million for the bridge, which shows the numbers were never comparable in the first place.",
      "Beyond the lesson, \"the network is secure\" is an incomplete sentence: you have to ask secure against what, and at what price. The shape that matters is that work and stake get more expensive as the network grows, while bridges stay priced by the money inside them, which is what made them the most expensive target of recent years."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر سعر العملة وشوف أي هجوم بيتأثر أكتر.',
    en: 'Change the coin price and see which attack moves most.'
  },
  task: { ar: 'رتّب الهجمات من الأرخص للأغلى بأرقامك.', en: 'Rank the attacks from cheapest to most expensive with your numbers.' },
  schematic: false,
  source: { label: 'Ethereum.org — attack vectors and consensus costs', url: 'https://ethereum.org/en/developers/docs/consensus-mechanisms/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var hashPriceDay = 60, coinPrice = 2000, supply = 120000000, bridgeTvl = 50000000, blocks = 6;
    var mPow = api.metric({ label: { ar: '51% شغل / يوم', en: '51% PoW / day' }, unit: '$' });
    var mPos = api.metric({ label: { ar: '33% حصة', en: '33% stake' }, unit: '$' });
    var mBridge = api.metric({ label: { ar: 'سرقة جسر', en: 'Bridge drain' }, unit: '$' });

    api.ui.slider(api.panel, { label: { ar: 'سعر الهاش (لكل 100% / يوم)', en: 'Hash price (per 100% / day)' }, min: 10, max: 500, step: 10, value: 60, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { hashPriceDay = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'سعر العملة', en: 'Coin price' }, min: 10, max: 5000, step: 10, value: 2000, format: function (v) { return '$' + v.toLocaleString('en-US'); }, oninput: function (v) { coinPrice = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'قيمة الجسر', en: 'Bridge value' }, min: 1000000, max: 500000000, step: 1000000, value: 50000000, format: function (v) { return '$' + (v / 1e6).toFixed(0) + 'M'; }, oninput: function (v) { bridgeTvl = v; calc(); } });

    function calc() {
      var powDay = hashPriceDay * 0.51;
      var pos = supply * 0.33 * coinPrice;
      mPow.set('$' + Math.round(powDay).toLocaleString('en-US'));
      mPos.set('$' + Math.round(pos).toLocaleString('en-US'));
      mBridge.set('$' + Math.round(bridgeTvl).toLocaleString('en-US'));
      draw(powDay, pos, bridgeTvl);
    }

    function draw(powDay, pos, bridgeTvl) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30, baseY = h - 60, maxH = h - 160;
      var rows = [
        [api.t('51% شغل (يوم)', '51% PoW (day)'), powDay, '#78beff'],
        [api.t('33% حصة', '33% stake'), pos, '#ffce78'],
        [api.t('سرقة جسر', 'bridge drain'), bridgeTvl, '#ef6472']
      ];
      var maxV = Math.max(powDay, pos, bridgeTvl);
      ctx.textAlign = 'left';
      rows.forEach(function (r, i) {
        var bh = Math.max(4, r[1] / maxV * maxH);
        var x = padX + 30 + i * 190;
        ctx.fillStyle = r[2]; ctx.globalAlpha = 0.85;
        ctx.fillRect(x, baseY - bh, 110, bh);
        ctx.globalAlpha = 1;
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText('$' + Math.round(r[1]).toLocaleString('en-US'), x, baseY - bh - 8);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(r[0], x, baseY + 16);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الهجمات اللي بتتصعّب بحجم الشبكة: الشغل والحصة. الهجمات اللي بتسهل: الجسور.', 'Attacks that get harder as the network grows: work and stake. Attacks that get easier: bridges.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التكلفة مش رقم واحد: هي علاقة بين الهجوم ونموذج الأمان. الجسر بيحمي أصل، مش بيحمي شبكة.',
      '<b>Takeaway:</b> Cost is not one number: it is a relation between the attack and the security model. A bridge protects an asset, not a network.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
