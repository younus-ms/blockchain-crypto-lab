LAB.define({
  id: 'trilemma', num: 97, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4l8 15H4l8-15z"/><circle cx="12" cy="14" r="2"/></svg>',
  title: { ar: 'الترايلما: مقايضة مش قانون', en: 'The trilemma: a trade, not a law' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'حرّك الإنتاجية وشوف أثرها على عدد العقد وعلى التكلفة. التلاتة مش بيمشوا مع بعض بسهولة.', en: 'Raise throughput and watch what happens to node count and cost. The three do not move together easily.' },
  fact: {
    ar: 'الترايلما بتقول إن الأمان والتوزيع والإنتاجية بيتنافسوا على نفس الموارد. السبب ملموس: عقدة لازم تتحقق من كل بلوك، فلو البلوكات أكبر وأسرع، العقدة محتاجة جهاز أكبر ومساحة أكبر، وعدد الناس القادرين على التشغيل بيقل. ده نموذج محسوب من مدخلاتك، مش حكم على شبكة معيّنة: بيوريك اتجاه المقايضة.',
    en: 'The trilemma says security, decentralization and throughput compete for the same resources. The reason is concrete: a node must verify every block, so bigger and faster blocks need a bigger machine and more disk, and fewer people can run one. This is a model computed from your inputs, not a verdict on any network: it shows the direction of the trade.'
  },
  plain: {
    ar: [
      "الترايلما بتقول إن تلات حاجات بيتنافسوا على نفس الموارد: الأمان (إن الشبكة ما تتكسروش)، التوزيع (إن ناس كتير تقدروا تشغّلوا عقدة)، والإنتاجية (إن الشبكة تستوعب معاملات كتير بسرعة). السبب مش فلسفي: كل عقدة لازم تتحقق من كل بلوك، فلو البلوكات بقت أكبر وأسرع، العقدة محتاجة إنترنت أسرع وقرص أكبر، وعدد الناس القادرين على التشغيل بيقل.",
      "تخيّلها زي بوابة في استاد: لو وسّعتها، الناس بتعدّي أسرع، بس البوابة الأوسع محتاجة مبنى أكبر وشوارع أوسع، ومبنى أكبر مش كل حي يقدر يبنيه. السرعة اللي كسبتها اتدفعت من مكان تاني.",
      "في الشاشة تلات سلايدرين: حجم البلوك، زمن البلوك، وعرض النطاق. الحساب بيطلع تلات أرقام: المعاملات في الثانية = (حجم البلوك بالبايت ÷ 250 بايت للمعاملة) ÷ زمن البلوك؛ النمو السنوي للقرص = حجم البلوك × عدد البلوكات في السنة؛ والعقد المتوقعة بتتحسب من نسبة عرض النطاق المتاح للاحتياج (حجم البلوك × 8 ÷ زمن البلوك، مضروب في هامش 4). المثلث بيرسم نقطة بتتحرك بين الإنتاجية والتوزيع والأمان حسب الدرجات. على الإعدادات الافتراضية: حوالي 333 معاملة في الثانية، 10,000 عقدة متوقعة، ونمو سنوي 2.6 تيرابايت. كبّر البلوك لـ50 ميجا وشوف العقد بتنزل لإيه.",
      "الفايدة خارج الدرس إن الترايلما مش قانون كوني، هي نتيجة موارد. أي مشروع بيقولك «هنعمل كل حاجة» لازم تسأله دفع إيه، والطبقات التانية (rollups) هي محاولة تدفع التكلفة على مستوى مختلف مش إنها تلغيها."
    ],
    en: [
      "The trilemma says three things compete for the same resources: security (the network cannot be broken), decentralization (many people can run a node), and throughput (the network handles many transactions quickly). The reason is not philosophical: every node must verify every block, so if blocks get bigger and faster a node needs a faster connection and a bigger disk, and fewer people can run one.",
      "Think of a gate at a stadium. Widen it and people pass faster, but a wider gate needs a bigger building and wider streets, and not every neighbourhood can build that. The speed you gained was paid for somewhere else.",
      "On screen there are three sliders: block size, block time and bandwidth. The arithmetic produces three figures: transactions per second is block size in bytes divided by 250 bytes per transaction, then divided by block time; yearly disk growth is block size times blocks per year; and expected nodes comes from the ratio of available bandwidth to the requirement, block size times 8 divided by block time, with a margin of four. The triangle draws a point that moves between throughput, decentralization and security according to those scores. At the defaults: about 333 transactions per second, 10,000 expected nodes, and 2.6 terabytes of growth a year. Push the block to fifty megabytes and watch the node count fall.",
      "Beyond the lesson, the trilemma is not a law of nature, it is a resource result. Any project claiming to do all three must tell you what it paid, and second layers such as rollups are an attempt to move the cost to a different level rather than to abolish it."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد حجم البلوك وشوف عدد العقد المتوقع بينزل.',
    en: 'Raise block size and watch the expected node count fall.'
  },
  task: { ar: 'لاقي النقطة اللي بعدها التوزيع بيتأثر بشكل واضح.', en: 'Find the point where decentralization clearly suffers.' },
  schematic: false,
  source: { label: 'Vitalik Buterin — the blockchain trilemma (scaling tradeoffs)', url: 'https://vitalik.eth.limo/general/2021/05/23/scaling.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var blockMB = 1, blockSec = 12, bandwidth = 25;
    var mTps = api.metric({ label: { ar: 'معاملات/ثانية', en: 'TPS' } });
    var mNodes = api.metric({ label: { ar: 'عقد متوقعة', en: 'Expected nodes' } });
    var mDisk = api.metric({ label: { ar: 'نمو سنوي', en: 'Yearly growth' }, unit: 'TB' });

    api.ui.slider(api.panel, { label: { ar: 'حجم البلوك (ميجابايت)', en: 'Block size (MB)' }, min: 0.1, max: 50, step: 0.1, value: 1, format: function (v) { return v.toFixed(1) + ' MB'; }, oninput: function (v) { blockMB = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'زمن البلوك (ثانية)', en: 'Block time (s)' }, min: 1, max: 600, step: 1, value: 12, oninput: function (v) { blockSec = v; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'عرض النطاق (ميجابت/ث)', en: 'Bandwidth (Mbit/s)' }, min: 1, max: 500, step: 1, value: 25, oninput: function (v) { bandwidth = v; calc(); } });

    function calc() {
      var txSize = 250; // بايت تقريبي لكل معاملة — مُعلَّم
      var tps = (blockMB * 1e6 / txSize) / blockSec;
      var yearlyTB = blockMB * (365 * 24 * 3600 / blockSec) / 1e6;
      // العقد المتوقعة: نسبة من يقدروا يستقبلوا البلوك في وقته بعرض النطاق المتاح
      var needMbit = blockMB * 8 / blockSec;
      var nodes = 10000 * Math.max(0.01, Math.min(1, bandwidth / (needMbit * 4)));
      mTps.set(tps.toFixed(0));
      mNodes.set(Math.round(nodes).toLocaleString('en-US'));
      mDisk.set(yearlyTB.toFixed(1));
      draw(tps, nodes, needMbit);
    }

    function draw(tps, nodes, needMbit) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var cx = w / 2, cy = 110, R = 78;
      // مثلث
      var pts = [[cx, cy - R], [cx - R * 0.87, cy + R * 0.5], [cx + R * 0.87, cy + R * 0.5]];
      ctx.strokeStyle = 'rgba(120,150,185,0.5)';
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.stroke();
      var tScore = Math.min(1, tps / 5000);
      var dScore = Math.min(1, nodes / 10000);
      var sScore = Math.min(1, 1 - blockMB / 50);
      // نقطة داخل المثلث بوزن الدرجات
      var px = (pts[0][0] * tScore + pts[1][0] * dScore + pts[2][0] * sScore) / (tScore + dScore + sScore + 0.0001);
      var py = (pts[0][1] * tScore + pts[1][1] * dScore + pts[2][1] * sScore) / (tScore + dScore + sScore + 0.0001);
      ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#ffce78'; ctx.fill();
      ctx.textAlign = 'center';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(190,210,235,0.95)';
      ctx.fillText(api.t('إنتاجية', 'throughput'), pts[0][0], pts[0][1] - 10);
      ctx.fillText(api.t('توزيع', 'decentralization'), pts[1][0] - 10, pts[1][1] + 18);
      ctx.fillText(api.t('أمان', 'security'), pts[2][0] + 10, pts[2][1] + 18);
      ctx.textAlign = 'left';
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.9)';
      ctx.fillText(api.t('لازم ' + needMbit.toFixed(1) + ' ميجابت/ث لاستقبال البلوك في وقته.', 'Receiving a block in time needs ' + needMbit.toFixed(1) + ' Mbit/s.'), 30, h - 40);
      ctx.fillStyle = 'rgba(140,165,195,0.75)';
      ctx.fillText(api.t('حجم المعاملة 250 بايت كافتراض، والنموذج مبسّط ومكتوب في الكود.', 'Transaction size is assumed at 250 bytes; the model is simplified and written in the code.'), 30, h - 18);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الترايلما مش قانون كوني: هي نتيجة موارد. أي حل بيكسب إنتاجية لازم يقولك إيه اللي دفعه، وده اللي بيميز التصميم الصادق.',
      '<b>Takeaway:</b> The trilemma is not a law of nature: it is a resource result. Any design that gains throughput must say what it paid, and that is what separates honest design.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
