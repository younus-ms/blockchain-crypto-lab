LAB.define({
  id: 'propagation', num: 20, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="2.5"/><circle cx="4" cy="6" r="2"/><circle cx="20" cy="6" r="2"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="18" r="2"/><path d="M6 7l4 4M18 7l-4 4M6 17l4-4M18 17l-4-4"/></svg>',
  title: { ar: 'انتشار البلوك: زمن الشبكة = بلوكات عمياء', en: 'Block propagation: latency becomes orphans' },
  subtitle: { ar: 'الشبكة', en: 'The network' },
  card: { ar: 'حدّد زمن الانتشار وزمن البلوك وشوف نسبة البلوكات العمياء وتأثيرها على الأمان.', en: 'Set propagation delay and block time and read the stale rate and what it does to security.' },
  fact: {
    ar: 'لو بلوك وصلك متأخر، ممكن تعدّن على أب قديم وتطلع بلوك عمياء. بنموذج بسيط: نسبة العمياء ≈ 1 − e^(−تأخير/زمن البلوك). في البيتكوين زمن البلوك 600 ثانية والتأخير الفعلي في حدود ثانية إلى بضع ثوانٍ، فالعمياء أقل من 1%. لو قصّرت الزمن لثانيتين زي بعض الشبكات، التأخير بيبقى كبير نسبيًا والعمياء بتزيد بشدة. ده نموذج تعليمي مبسّط (شبكة كاملة الترابط) وليس محاكاة شبكة حقيقية.',
    en: 'If a block reaches you late, you may mine on an older parent and produce a stale block. A simple model: stale rate ≈ 1 − e^(−delay/block time). Bitcoin\'s block time is 600 s and real delay is roughly one to a few seconds, so staleness stays under 1%. Shorten the block time to two seconds, as some chains do, and delay becomes large relative to it and staleness climbs steeply. This is a teaching model (fully connected network), not a real network simulation.'
  },
  plain: {
    ar: [
      "لما معدّن يلاقي بلوك، بيبعت للشبكة. البلوك بياخد وقت يوصل للكل، وخلال الوقت ده معدّنين تانيين لسه شغالين على البلوك اللي قبله، فممكن يطلعوا بلوك من فرع تاني ويبقى بلوك عمياء. نسبة البلوكات العمياء بتزيد مع نسبة التأخير لزمن البلوك: لو التأخير ثانية وزمن البلوك عشر دقايق، النسبة صغيرة جدًا؛ ولو زمن البلوك ثانيتين، التأخير بيبقى نص الزمن والعمياء بتبقى ضخمة.",
      "تخيّلها زي ما تلعب كورة على ملعب كبير: الكورة بتوصل للاعب متأخر، فبيلعب على موقع زميله القديم مش الجديد. المشكلة مش إنه بيلعب غلط، المشكلة إن المعلومات وصلته متأخرة.",
      "الأرقام على الشاشة: المنزلقين بيحددوا التأخير بالثواني وزمن البلوك بالثواني. البرنامج بيحسب النسبة بمعادلة بسيطة: 1 ناقص e أس (سالب التأخير ÷ زمن البلوك). عند تأخير ثانية وزمن بلوك 600 ثانية النسبة 0.17%، وعند تأخير ثانية وزمن بلوك ثانيتين النسبة تقرب من 39%. «أمان فعّال» = 100 ناقص النسبة، لأن كل بلوك عمياء معناه أن قوة الهاش بتتوزع على فرعين والهجوم بيبقى أرخص. الرسم بيوري المنحنى كله مقابل التأخير، والنقطة الحالية معلّمة.",
      "الفايدة خارج الدرس إن ده يفسّر ليه البيتكوين اختارت 10 دقايق مش ثانية: مش عشان الكسل، عشان زمن الانتشار على شبكة حقيقية بيستهلك جزء من زمن البلوك، وكل ما الجزء ده يكبر الأمان بيقل. وده نموذج تعليمي مبسط — شبكة حقيقية فيها عقد بتوصل بسرعات مختلفة."
    ],
    en: [
      "When a miner finds a block it broadcasts it. The block takes time to reach everyone, and during that time other miners are still working on the previous block, so they may produce a block on a different branch and end up stale. The stale rate rises with the ratio of delay to block time: one second of delay against a ten-minute block is negligible, while a two-second block time makes delay half the interval and staleness enormous.",
      "Think of playing football on a very large pitch. The ball reaches a player late, so he plays to where his teammate was rather than where he now is. He is not playing badly; his information arrived late.",
      "The figures on screen: two sliders set the delay in seconds and the block time in seconds, and the rate is computed with a simple formula, one minus e to the power of minus delay over block time. One second of delay against a 600-second block gives 0.17 percent, while one second against a two-second block approaches 39 percent. \"Effective security\" is 100 minus that rate, because every stale block means hash power split across two branches and a cheaper attack. The drawing plots the whole curve against delay with the current point marked.",
      "Outside the classroom this explains why Bitcoin settled on ten minutes rather than one second. It is not laziness: propagation over a real network consumes part of the block interval, and the more of the interval it eats the weaker the security. And note the honesty of the model: it assumes a fully connected network, where real nodes receive blocks at different speeds."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي زمن البلوك 2 ثانية والتأخير 1 ثانية: العمياء بتقرب من 40% — وده سبب اختيار زمن بلوك أطول في البيتكوين.',
    en: '<b>Try this:</b> set block time to 2 s and delay to 1 s: staleness approaches 40%, which is why Bitcoin chose a longer block time.'
  },
  schematic: true,
  source: { label: 'Decker & Wattenhofer, Information Propagation in the Bitcoin Network (P2P 2013)', url: 'https://www.tik.ee.ethz.ch/file/49318d3f56c1d525aabf7fda78b23fc0/P2P2013_041.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var delay = 2, blockTime = 600;
    var mStale = api.metric({ label: { ar: 'نسبة العمياء', en: 'Stale rate' }, unit: '%' });
    var mEff = api.metric({ label: { ar: 'أمان فعّال', en: 'Effective security' }, unit: '%' });

    api.ui.slider(api.panel, { label: { ar: 'تأخير الانتشار (ثانية)', en: 'Propagation delay (s)' }, min: 0.2, max: 10, step: 0.2, value: delay,
      format: function (v) { return '\u2066' + v.toFixed(1) + ' s\u2069'; }, oninput: function (v) { delay = v; render(); } });
    api.ui.slider(api.panel, { label: { ar: 'زمن البلوك (ثانية)', en: 'Block time (s)' }, min: 1, max: 900, step: 1, value: blockTime,
      format: function (v) { return '\u2066' + v + ' s\u2069'; }, oninput: function (v) { blockTime = v; render(); } });

    function render() {
      var stale = 1 - Math.exp(-delay / blockTime);
      mStale.set((stale * 100).toFixed(1));
      mStale.tone(stale < 0.02 ? '#5bd97a' : stale < 0.15 ? '#f7b23f' : '#ef6472');
      mEff.set((100 - stale * 100).toFixed(1));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 40, padTop = 30, padBot = 40;
      // منحنى العمياء كدالة في التأخير عند زمن البلوك الحالي
      var maxD = 10;
      ctx.strokeStyle = 'rgba(36,55,79,0.9)';
      ctx.beginPath(); ctx.moveTo(padX, h - padBot); ctx.lineTo(w - 20, h - padBot); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(padX, padTop); ctx.lineTo(padX, h - padBot); ctx.stroke();
      ctx.strokeStyle = '#f0b429';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var i = 0; i <= 60; i++) {
        var d = maxD * i / 60;
        var s = 1 - Math.exp(-d / blockTime);
        var x = padX + (w - padX - 20) * d / maxD;
        var y = h - padBot - (h - padTop - padBot) * s;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      // المؤشر
      var cx = padX + (w - padX - 20) * Math.min(delay, maxD) / maxD;
      var cy = h - padBot - (h - padTop - padBot) * stale;
      ctx.fillStyle = '#37d6c2';
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('نسبة البلوكات العمياء مقابل تأخير الانتشار', 'Stale rate against propagation delay'), padX, 18);
      ctx.font = '500 10px ui-monospace,Menlo,Consolas,monospace';
      ctx.fillStyle = 'rgba(150,175,205,0.85)';
      ctx.fillText('0', padX - 4, h - padBot + 14);
      ctx.fillText('delay (s)', w - 80, h - padBot + 14);
      ctx.fillText('0%', padX - 26, h - padBot);
      ctx.fillText('100%', padX - 36, padTop + 4);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> زمن البلوك مش اختيار حر: هو مقايضة مع زمن الشبكة. كل ما تقصّره، البلوكات العمياء تزيد، وقوة الأمان الفعلية تقل.',
      '<b>Takeaway:</b> Block time is not a free choice: it trades against network latency. Shorten it and stale blocks rise while effective security falls.'));

    render();
    st.onDraw(function () { render(); });
  }
});
