LAB.define({
  id: 'confirmations', num: 89, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/></svg>',
  title: { ar: 'التأكيدات: كام بلوك يكفّوا', en: 'Confirmations: how many blocks are enough' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'لو المهاجم بيملك نسبة من الهاش، احسب احتمال إنه يلحقك بعد z بلوك.', en: 'If the attacker holds a share of the hash rate, compute the chance they catch up after z blocks.' },
  fact: {
    ar: 'المعاملة بتبقى أعمق مع كل بلوك بيتبني فوقها. لو المهاجم بيملك نسبة q من الهاش، احتمال إنه يلحق سلسلة أطول بعد z بلوك بيقرب من (q/p)^z، حيث p = 1 − q. الحساب هنا حقيقي: الصيغة محسوبة بقيم q وz من المنزلقات، والقيم صغيرة جدًا بتتعرض كأس سالب.',
    en: 'A transaction gets deeper with every block built on top of it. If the attacker holds a share q of the hash rate, the chance they catch up after z blocks approaches (q/p)^z, where p = 1 − q. The computation here is real: the formula is evaluated from the q and z on the sliders, and very small values are shown as negative exponents.'
  },
  plain: {
    ar: [
      "التأكيدات هي عدد البلوكات اللي اتبنت فوق المعاملة. كل بلوك بيزيد العمق، وبيزيد تكلفة إلغاء المعاملة. السؤال العملي: كام بلوك يكفي؟ الإجابة مش «6» على طول: هي بتعتمد على نسبة الهاش اللي مع المهاجم. لو معاه نسبة q، فاحتمال إنه يلحق سلسلة أطول بعد z بلوك تقريبًا (q/p)^z، حيث p = 1 − q.",
      "تخيّلها زي ما تنتظر تأكيدات على حوالة بنكية: كل يوم بيعدّي بيصعب إلغاء الحوالة، لكن لو البنك نفسه هو اللي عايز يلغيها، الانتظار مش هيساعد. الأمان الحقيقي جاي من إن مفيش طرف بيملك القوة الكافية.",
      "في الشاشة منزلقين: نسبة هاش المهاجم q (من 1 لـ49%)، وعدد التأكيدات z. البرنامج بيحسب الاحتمال بالصيغة، ويعرضه كنسبة مئوية أو كأس سالب لو صغير جدًا، وبيحسب أقل عدد تأكيدات يخلي الاحتمال تحت 0.1%. عند q = 30% وz = 6: الاحتمال 0.62%، ومحتاج 12 تأكيد عشان ينزل تحت 0.1%. عند q = 40% و6 تأكيدات: 4.6%. وعند q قريب من 50%: الأرقام بتقف عند 1 مهما زوّدت، والعدّاد بيكتب «مستحيل».",
      "الفايدة خارج الدرس إنك بتقدر تقرر بنفسك: مبلغ صغير يستحمل تأكيد أو اتنين، ومبلغ كبير يستحق انتظار أكتر. والقرار ده مش إحساس، هو احتمال محسوب من نسبة قوة الشبكة."
    ],
    en: [
      "Confirmations are the blocks built on top of a transaction. Each one adds depth and raises the cost of undoing it. The practical question is how many are enough, and the answer is not always six: it depends on the attacker's share of hash power. With a share q, the chance they catch up after z blocks is roughly (q/p)^z, where p = 1 − q.",
      "Think of waiting for a bank transfer to clear. Each passing day makes a reversal harder, but if the bank itself wants to reverse it, waiting does not help. Real safety comes from no single party holding enough power.",
      "On screen two sliders set the attacker's hash share q from 1 to 49 percent and the confirmation count z. The program computes the probability from the formula, shows it as a percentage or a negative exponent when very small, and computes the fewest confirmations that push it below 0.1 percent. At q = 30 percent and six confirmations the chance is 0.62 percent and you need twelve to get under 0.1. At forty percent with six it is 4.6 percent. As q approaches one half the figures sit at one however long you wait, and the counter reads impossible.",
      "Beyond the lesson this lets you decide for yourself: a small payment tolerates one or two confirmations, a large one deserves a longer wait. And the decision is not a feeling, it is a probability computed from the network's power distribution."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي q = 0.4 وزوّد z لحد ما الاحتمال ينزل تحت 0.1%.',
    en: 'Set q = 0.4 and raise z until the chance drops below 0.1%.'
  },
  task: { ar: 'لاقي عدد التأكيدات اللي بيخلي الخطر مقبول.', en: 'Find the confirmation count that makes the risk acceptable.' },
  schematic: false,
  source: { label: 'Bitcoin whitepaper §11 — calculations (gambler\u2019s ruin form)', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var q = 0.3, z = 6;
    var mProb = api.metric({ label: { ar: 'احتمال النجاح', en: 'Attack chance' } });
    var mNeed = api.metric({ label: { ar: 'z المطلوب لـ 0.1%', en: 'z for 0.1%' } });
    var mVerdict = api.metric({ label: { ar: 'الحالة', en: 'State' } });

    api.ui.slider(api.panel, { label: { ar: 'نسبة هاش المهاجم q', en: 'Attacker hash q' }, min: 1, max: 49, step: 1, value: 30, format: function (v) { return v + '%'; }, oninput: function (v) { q = v / 100; calc(); } });
    api.ui.slider(api.panel, { label: { ar: 'التأكيدات z', en: 'Confirmations z' }, min: 1, max: 30, step: 1, value: 6, oninput: function (v) { z = v; calc(); } });

    function prob(qq, zz) { var p = 1 - qq; return Math.pow(qq / p, zz); }

    function calc() {
      var pr = prob(q, z);
      // أقل z يخلي الاحتمال تحت 0.001
      var need = 1;
      while (need < 500 && prob(q, need) > 0.001) need++;
      mProb.set(pr < 0.0001 ? pr.toExponential(2) : (pr * 100).toFixed(4) + '%');
      mNeed.set(need > 400 ? api.t('مستحيل', 'impossible') : String(need));
      mVerdict.set(pr < 0.001 ? api.t('مقبول', 'acceptable') : api.t('خطر', 'risky'));
      draw(pr, need);
    }

    function draw(pr, need) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 44, plotW = w - padX * 2, plotH = h - 84;
      var P = window.LAB.plot(ctx, { x: padX, y: 40, w: plotW, h: plotH, xmin: 1, xmax: 30, ymin: 0, ymax: 1 });
      window.LAB.curve(ctx, P, function (zz) { return Math.min(1, prob(q, zz)); }, 'rgba(239,100,114,0.9)', 2);
      ctx.beginPath(); ctx.arc(P.X(z), P.Y(Math.min(1, pr)), 6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffce78'; ctx.fill();
      ctx.textAlign = 'left';
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.9)';
      ctx.fillText(api.t('التأكيدات z ←', 'confirmations z →'), padX + plotW - 100, h - 30);
      ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
      ctx.font = '600 10.5px ui-monospace,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('(q/p)^z = (' + q.toFixed(2) + '/' + (1 - q).toFixed(2) + ')^' + z + ' = ' + pr.toExponential(2), padX, 24);
      ctx.restore();
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الصيغة دي هي احتمال إن المهاجم يلحق بعد z بلوك. عند q ≥ 50% الاحتمال بيفضل 1 مهما زوّدت.', 'This is the chance the attacker catches up after z blocks. At q ≥ 50% it stays 1 no matter how many confirmations you wait.'), padX, h - 12);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> التأكيدات بتقلل الخطر أُسّيًا، لكنها مش بتحله لو المهاجم بيملك نص الهاش. الأمان الحقيقي من توزيع القوة.',
      '<b>Takeaway:</b> Confirmations reduce risk exponentially, but do not fix it if the attacker holds half the hash rate. Real safety comes from power being spread.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
