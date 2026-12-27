LAB.define({
  id: 'attack-51', num: 11, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M6 20V11M12 20V5M18 20v-6"/><path d="M4 6l3 2 3-3 3 3 3-2 4 3"/></svg>',
  title: { ar: 'هجوم 51%: إمتى بيشتغل فعلًا؟', en: 'A 51% attack: when does it actually work?' },
  subtitle: { ar: 'الأمان', en: 'Security' },
  card: { ar: 'حدّد نسبة الهاش عند المهاجم وشوف سباق 200 بلوك: هل سلسلته تسبق الأمناء، وبعد كام تأكيد؟', en: 'Set the attacker share and watch a 200-block race: does their chain overtake the honest one, and after how many confirmations?' },
  fact: {
    ar: 'لو المهاجم معاه نسبة q من الهاش، احتمال إنه يلحق بالسلسلة الأمينة بعد z بلوك تقريبه بيقل أُسّيًا مع z (مسيرة عشوائية: (q/p)^z). بالحساب الدقيق: عند q=0.3 احتمال اللحاق بعد 6 تأكيدات 0.6%، وعند q=0.35 بيطلع 2.4%، وعند q=0.45 يقفز لـ30%، وعند q≥0.5 يبقى 100% مهما استنيت. الهجوم مش بيسرق عملات من محافظ (التوقيعات بتحميها)، هو بيسمح بصرف مزدوج ومراجعة (censorship) على شبكته. الحساب هنا محاكاة مونت كارلو حقيقية لسباق بلوكات.',
    en: 'With a share q of hash power, the chance of catching up after z confirmations falls roughly exponentially in z (Nakamoto\'s formula). Computed exactly: at q=0.3 the catch-up chance after 6 confirmations is 0.6%, at q=0.35 it is 2.4%, at q=0.45 it jumps to 30%, and at q≥0.5 it is 100% however long you wait. The attack does not steal coins from wallets (signatures protect those): it enables double spends and censorship on their network. The numbers here come from a real Monte Carlo race.'
  },
  plain: {
    ar: [
      "السؤال هنا: لو واحد معاه نسبة من قوة التعدين، إمتى يقدر يقلب بلوك مدفوع فيه ويتصرف تاني؟ الإجابة مش «لما يعدّي 50%» بس. الفكرة إن الشغل زي سباق: الأمناء بيكسبوا بلوك كل ما يلاقوا واحد، والمهاجم كذلك، والفرق بينهم بيتحرّك زي مسيرة عشوائية. لو المهاجم أقل من النص، الفرق بيميل يرجع لصفر مع الوقت، واحتمال إنه يلحق بعد z بلوك بيقل أُسّيًا: تقريبًا (نسبته ÷ نسبة الأمناء) أس z.",
      "تخيّلها زي سباق جري فيه واحد أسرع وواحد أبطأ: البطيء عنده فرصة يسبق لو الفرق بسيط والمسافة قصيرة، لكن كل ما المسافة تطول، احتمال إنه يفضل ورا بيزيد. عشان كده «التأكيدات» مش طقس، هي طول المسافة اللي بتخلي اللحاق مستحيل عمليًا.",
      "الأرقام على الشاشة: نسبة الهاش بتتحدد بالمنزلق، والبرنامج بيجري 40 محاكاة، كل واحدة 200 بلوك، وكل بلوك بيتحسب لمين بالقرعة حسب النسبة. «احتمال فوز المهاجم» = نسبة المحاكسات اللي خلص فيها المهاجم ببلوكات أكتر. «متوسط عمق السلسلة البديلة» = متوسط الفرق بين السلسلتين في المحاكسات اللي كسبها. «احتمال اللحاق عند 6 تأكيدات» بيتحسب بالمعادلة (q/p)^6، عند 30% بيطلع 0.6%، وعند 45% بيطلع 30%. «تأكيدات تكفي» هو أصغر عدد z يخلّي الاحتمال ده أقل من 0.1%. والرسم بيوري سباق واحد من الأربعين، خط أخضر للأمناء وخط أحمر للمهاجم.",
      "الفايدة خارج الدرس إنك بتقرر بنفسك كام تأكيد يكفي لمعاملة بمبلغ معيّن: مبلغ صغير بيستحمل تأكيدين، ومبلغ كبير بيستحق انتظار أكتر، والحساب مش إحساس، هو احتمال."
    ],
    en: [
      "The question here is when someone holding a share of mining power can reverse an already-paid block and spend the same coins again. The answer is not simply \"once they pass 50 percent\". Think of the work as a race: the honest miners find a block each time they get lucky, the attacker does the same, and the gap between them moves like a random walk. Below half, the gap tends back toward zero, and the chance the attacker catches up after z blocks falls exponentially, roughly (attacker share ÷ honest share) to the power z.",
      "Picture a footrace between a faster runner and a slower one. The slower runner can still be ahead if the gap is small and the distance short, but the longer the race runs, the more likely it is that he stays behind. That is why confirmations are not a ritual: they are the length of the race that makes catching up impractical.",
      "The numbers on screen: the slider sets the hash share, the program runs forty simulations of two hundred blocks, and each block is drawn for one side according to that share. \"Attacker wins\" is the share of runs that ended with the attacker holding more blocks. \"Average fork depth\" is the mean gap in the runs the attacker won. \"Catch-up at 6 confirmations\" is computed as (q/p)^6, which gives 0.6 percent at thirty percent and thirty percent at forty-five. \"Confirmations for 0.1%\" is the smallest z that pushes that chance below one in a thousand. The drawing shows one of the forty races, green for the honest chain and red for the attacker's.",
      "What you take away is a way to decide for yourself how many confirmations a payment deserves: a small amount can live with two, a large one is worth waiting on, and the decision is a probability rather than a feeling."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابدأ بـ 20% وشوف السباق، بعدين 45%، بعدين 55%. لاحظ الفرق مش خطي — بين 45 و55 السلوك بيتغيّر تمامًا.',
    en: '<b>Try this:</b> start at 20% and watch the race, then 45%, then 55%. The change is not linear: between 45 and 55 the behaviour flips.'
  },
  task: { ar: 'وصّل المهاجم لنسبة تخلّيه يفوز في السباق.', en: 'Push the attacker share high enough to win the race.' },
  schematic: false,
  source: { label: 'S. Nakamoto, Bitcoin whitepaper §11 — Calculations', url: 'https://bitcoin.org/bitcoin.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var share = 0.35, blocks = 200, runs = 40;
    var result = null, goal = api.goal(api.t('شغّل السباق الأول.', 'Run the race first.'));

    var mWin = api.metric({ label: { ar: 'احتمال فوز المهاجم', en: 'Attacker wins' }, unit: '%' });
    var mDepth = api.metric({ label: { ar: 'متوسط عمق السلسلة البديلة', en: 'Avg fork depth' } });
    var mExp = api.metric({ label: { ar: 'احتمال اللحاق عند 6 تأكيدات', en: 'Catch-up at 6 conf.' }, unit: '%' });
    var mSafe = api.metric({ label: { ar: 'تأكيدات تكفي (0.1%)', en: 'Confirmations for 0.1%' } });

    api.ui.slider(api.panel, {
      label: { ar: 'نسبة هاش المهاجم', en: 'Attacker hash share' }, min: 5, max: 70, step: 1, value: Math.round(share * 100),
      format: function (v) { return '\u2066' + v + '%\u2069'; },
      oninput: function (v) { share = v / 100; run(); }
    });
    api.ui.button(api.panel, { label: { ar: 'شغّل السباق (40 محاكاة)', en: 'Run the race (40 sims)' }, onclick: function () { run(); } });

    function run() {
      var wins = 0, depths = [];
      for (var r = 0; r < runs; r++) {
        var honest = 0, att = 0, maxLead = 0;
        for (var i = 0; i < blocks; i++) {
          if (Math.random() < share) att++; else honest++;
          maxLead = Math.max(maxLead, att - honest);
        }
        if (att > honest) { wins++; depths.push(att - honest); }
      }
      var p = wins / runs;
      // مسيرة عشوائية (gambler's ruin): احتمال إن المهاجم يلحق في أي وقت = (q/p)^z
      // نتيجة كلاسيكية قابلة للاشتقاق: احتمال الوصول للصفر من مسافة z بقفزة +1 باحتمال q.
      function catchUp(q, z) {
        var honest = 1 - q;
        if (q >= honest) return 1;
        return Math.pow(q / honest, z);
      }
      var at6 = catchUp(share, 6) * 100;
      var safeZ = -1;
      for (var zz = 1; zz <= 60; zz++) { if (catchUp(share, zz) < 0.001) { safeZ = zz; break; } }
      result = { p: p, depths: depths, at6: at6, safeZ: safeZ };
      mWin.set((p * 100).toFixed(0));
      mWin.tone(p > 0.5 ? '#ef6472' : p > 0.15 ? '#f7b23f' : '#5bd97a');
      mDepth.set(depths.length ? (depths.reduce(function (a, b) { return a + b; }, 0) / depths.length).toFixed(1) : '0');
      mExp.set(at6 < 0.01 ? at6.toFixed(3) : at6.toFixed(1));
      mExp.tone(at6 < 0.1 ? '#5bd97a' : at6 < 5 ? '#f7b23f' : '#ef6472');
      mSafe.set(safeZ > 0 ? String(safeZ) : api.t('لا يوجد', 'none'));
      mSafe.tone(safeZ > 0 ? '#5bd97a' : '#ef6472');
      if (p > 0.5) goal.set(true, api.t('المهاجم بيكسب أغلب السباقات — سلسلته بقت الأطول.', 'The attacker wins most races — their chain becomes the longest.'));
      else goal.set(false, api.t('المهاجم لسه مش قادر يسبق باستمرار (فوز ' + (p * 100).toFixed(0) + '%).', 'The attacker still cannot keep up (wins ' + (p * 100).toFixed(0) + '%).'));
      draw();
    }
    function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      // شريط نسب الهاش
      var y = 40, bw = w - padX * 2, bh = 26;
      ctx.fillStyle = 'rgba(55,214,194,0.18)';
      ctx.fillRect(padX, y, bw, bh);
      ctx.fillStyle = 'rgba(239,100,114,0.75)';
      ctx.fillRect(padX, y, bw * share, bh);
      ctx.strokeStyle = '#24374f'; ctx.strokeRect(padX, y, bw, bh);
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(220,232,245,0.95)';
      ctx.fillText(api.t('المهاجم ' + Math.round(share * 100) + '%', 'Attacker ' + Math.round(share * 100) + '%'), padX + 8, y + 17);
      ctx.textAlign = 'right';
      ctx.fillText(api.t('الأمناء ' + Math.round((1 - share) * 100) + '%', 'Honest ' + Math.round((1 - share) * 100) + '%'), padX + bw - 8, y + 17);

      // رسم السباق: خطان تراكميان
      ctx.textAlign = 'left';
      var ox = padX, oy = y + 60, gw = bw, gh = h - oy - 46;
      ctx.strokeStyle = 'rgba(36,55,79,0.9)';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy + gh); ctx.lineTo(ox + gw, oy + gh); ctx.stroke();
      var honestY = [], attY = [];
      var hh = 0, aa = 0;
      for (var i = 0; i <= blocks; i++) {
        honestY.push(hh); attY.push(aa);
        if (Math.random() < share) aa++; else hh++;
      }
      var maxV = Math.max(hh, aa, 1);
      function px(i) { return ox + gw * i / blocks; }
      function py(v) { return oy + gh - gh * v / maxV; }
      ctx.strokeStyle = '#37d6c2'; ctx.lineWidth = 1.8;
      ctx.beginPath(); honestY.forEach(function (v, i) { if (i === 0) ctx.moveTo(px(i), py(v)); else ctx.lineTo(px(i), py(v)); }); ctx.stroke();
      ctx.strokeStyle = '#ef6472'; ctx.lineWidth = 1.8;
      ctx.beginPath(); attY.forEach(function (v, i) { if (i === 0) ctx.moveTo(px(i), py(v)); else ctx.lineTo(px(i), py(v)); }); ctx.stroke();
      ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = '#37d6c2'; ctx.fillText(api.t('السلسلة الأمينة', 'honest chain'), ox + 6, oy + 12);
      ctx.fillStyle = '#ef6472'; ctx.fillText(api.t('سلسلة المهاجم', 'attacker chain'), ox + 6, oy + 28);
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('200 بلوك — محاكاة واحدة من 40', '200 blocks — one of 40 runs'), ox + 6, oy + gh - 8);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> 51% مش سحر: هو سباق احتمالات. أقل من النص، احتمال اللحاق بيقل بسرعة مع كل تأكيد؛ وأكتر من النص، الأمان بيروح مهما استنيت.',
      '<b>Takeaway:</b> 51% is not magic: it is a probability race. Below half, the chance of catching up falls fast with each confirmation; above half, waiting longer does not buy safety.'));

    run();
    st.onDraw(function () { draw(); });
  }
});
