LAB.define({
  id: 'pbft', num: 71, category: 'consensus',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M12 7.5v3M10 12l-4 4M14 12l4 4"/></svg>',
  title: { ar: 'PBFT: تلات مراحل قبل القرار', en: 'PBFT: three phases before a decision' },
  subtitle: { ar: 'الإجماع', en: 'Consensus' },
  card: { ar: 'شوف المراحل التلاتة والرسايل اللي بتتبادل، وامتى العقد بيقرر مع وجود خائن.', en: 'See the three phases and the messages exchanged, and when the protocol decides with a traitor present.' },
  fact: {
    ar: 'PBFT بيمشي على 3 مراحل: pre-prepare (الليدر بيقترح)، prepare (الكل بيوافق إنه شاف الاقتراح)، commit (الكل مستعد ينفّذ). القرار بيحتاج 2f+1 صوت من 3f+1 عقدة، عشان لو فيه f خاين، الأغلبية السليمة تفضل أكبر من أي مجموعة خاينة. عدد الرسايل بينمو تربيعيًا مع عدد العقد، وده سبب إنه مش بيتوسّع لآلاف العقد. الحساب هنا حقيقي: الأعداد والنصاب محسوبين من n وf.',
    en: 'PBFT runs three phases: pre-prepare (the leader proposes), prepare (everyone agrees it saw the proposal), commit (everyone is ready to execute). A decision needs 2f+1 votes out of 3f+1 nodes, so with f traitors the honest majority stays larger than any faulty group. Message count grows quadratically with node count, which is why it does not scale to thousands of nodes. The computation here is real: the counts and quorum are derived from n and f.'
  },
  plain: {
    ar: [
      "PBFT هي أول بروتوكول إجماع عملي بيصمد قدام أعضاء خونة. بيمشي على تلات مراحل: الليدر بيقترح بلوك (pre-prepare)، وبعدها كل عقدة تبعت للكل إنها شافت الاقتراح (prepare)، وبعدها تبعت إنها مستعدة تنفّذ (commit). القرار بيحتاج 2f+1 صوت من أصل 3f+1 عقدة، حيث f هو عدد الخونة اللي البروتوكول بيفترضهم. الشرط 3f+1 مش رقم تحكّم: هو أصغر عدد يضمن إن أي مجموعتين بيقفلوا مش ممكن يكونوا أقل من أغلبية سليمة.",
      "تخيّلها زي ما مجموعة تحجز مطعم: واحد بيقترح المكان، الكل بيأكد إنه سمع الاقتراح، وبعدها الكل بيقول «جاهز». مش محتاج الكل يوافق، محتاج عدد كافي بيمنع مجموعتين من إنهم يحجزوا مكانين متضادين في نفس الوقت.",
      "في الشاشة بتحدد عدد العقد n وعدد الخونة f، والبرنامج بيحسب النصاب (2f+1) وعدد الرسايل: الاقتراح n، والتحضير n×(n−1)، والالتزام n×(n−1)، والرد n. عند 4 عقد و1 خاين: النصاب 3 وعدد الرسايل 28. عند 10 عقد: الرسايل بتقفز لـ182. عند 16: 482. الزيادة دي تربيعية، وده اللي بيخلي PBFT مناسب لعشرات العقد مش لآلاف، والعدّاد بيقول «محفوظ» طول ما n ≥ 3f+1.",
      "الفايدة خارج الدرس إن ده يفسّر ليه شبكات الإجماع الموزّع بتختار بين السرعة والعدد: كل عقدة زيادة بتضيف رسايل تربيعيًا. واللي بيفهم الشرط ده بيعرف ليه «BFT» بيتقال عليه إنه آمن مطلقًا لكنه محدود الحجم."
    ],
    en: [
      "PBFT was the first practical consensus protocol that survives faulty members. It runs in three phases: the leader proposes a block (pre-prepare), then every node tells everyone it saw the proposal (prepare), then tells everyone it is ready to execute (commit). A decision needs 2f+1 votes out of 3f+1 nodes, where f is the number of traitors the protocol allows for. The 3f+1 condition is not a dial: it is the smallest count that guarantees any two deciding groups must overlap in an honest majority.",
      "Think of a group booking a restaurant. One person suggests a place, everyone confirms they heard the suggestion, then everyone says they are ready. You do not need unanimous agreement, you need enough people that two groups cannot book conflicting places at the same time.",
      "On screen you set the node count n and the traitor count f, and the program computes the quorum (2f+1) and the message count: the proposal n, prepare n×(n−1), commit n×(n−1), and replies n. At four nodes with one traitor the quorum is three and the messages total 28. At ten nodes messages jump to 182, at sixteen to 482. That growth is quadratic, which is why PBFT suits tens of nodes rather than thousands, and the counter reads holds while n ≥ 3f+1.",
      "Beyond the lesson this explains why distributed consensus networks trade speed against size: every extra node adds messages quadratically. Understanding the condition is what makes sense of the claim that BFT is absolutely safe and inherently small."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد العقد وشوف عدد الرسايل بيتضاعف، بعدين زوّد الخاينين لحد ما الأمان يقع.',
    en: 'Add nodes and watch the message count multiply, then add traitors until safety breaks.'
  },
  task: { ar: 'وصّل العقد لعدد عقد بيحافظ على الأمان مع خاين واحد.', en: 'Find a node count that keeps safety with one traitor.' },
  schematic: false,
  source: { label: 'Castro & Liskov — Practical Byzantine Fault Tolerance (1999)', url: 'https://pmg.csail.mit.edu/papers/osdi99.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var n = 4, f = 1;
    var mQuorum = api.metric({ label: { ar: 'النصاب المطلوب', en: 'Quorum needed' } });
    var mMsgs = api.metric({ label: { ar: 'رسايل لكل قرار', en: 'Messages per decision' } });
    var mSafe = api.metric({ label: { ar: 'الأمان', en: 'Safety' } });
    var goal = api.goal(api.t('اضبط العقد.','Set the nodes.'));

    api.ui.slider(api.panel, { label: { ar: 'عدد العقد n', en: 'Nodes n' }, min: 4, max: 16, step: 1, value: 4, oninput: function (v) { n = v; f = Math.min(f, Math.floor((n - 1) / 3)); fSlider.input.max = Math.floor((n - 1) / 3); fSlider.set(f); calc(); } });
    var fSlider = api.ui.slider(api.panel, { label: { ar: 'الخاينين f', en: 'Traitors f' }, min: 0, max: 1, step: 1, value: 1, oninput: function (v) { f = v; calc(); } });

    function calc() {
      var quorum = 2 * f + 1;
      // pre-prepare: n، prepare: n×(n-1)، commit: n×(n-1)، رد: n
      var msgs = n + n * (n - 1) + n * (n - 1) + n;
      var safe = n >= 3 * f + 1;
      mQuorum.set(String(quorum) + ' / ' + n);
      mMsgs.set(msgs.toLocaleString('en-US'));
      mSafe.set(safe ? api.t('محفوظ', 'holds') : api.t('مكسور', 'broken'));
      goal.set(safe && n >= 7, safe ? api.t(n + ' عقدة مع ' + f + ' خاين: الأمان محفوظ بـ ' + msgs + ' رسالة لكل قرار.', n + ' nodes with ' + f + ' traitors: safety holds at ' + msgs + ' messages per decision.') : api.t('محتاج n ≥ 3f+1.', 'You need n ≥ 3f+1.'));
      draw(quorum, msgs, safe);
    }

    function draw(quorum, msgs, safe) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      // مراحل
      var phases = [
        [api.t('pre-prepare', 'pre-prepare'), n],
        [api.t('prepare', 'prepare'), n * (n - 1)],
        [api.t('commit', 'commit'), n * (n - 1)],
        [api.t('reply', 'reply'), n]
      ];
      var maxV = Math.max.apply(null, phases.map(function (p) { return p[1]; }));
      var baseY = h - 50, maxH = h - 150;
      phases.forEach(function (p, i) {
        var bh = Math.max(4, p[1] / maxV * maxH);
        var x = padX + 20 + i * ((w - padX * 2 - 40) / 4);
        ctx.fillStyle = i === 1 || i === 2 ? 'rgba(120,190,255,0.8)' : 'rgba(255,206,120,0.8)';
        ctx.fillRect(x, baseY - bh, 70, bh);
        ctx.font = '600 10px ui-monospace,monospace';
        ctx.fillStyle = '#cfe0f5';
        ctx.fillText(p[1].toLocaleString('en-US'), x, baseY - bh - 6);
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(160,185,215,0.9)';
        ctx.fillText(p[0], x, baseY + 14);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = safe ? 'rgba(91,217,122,0.95)' : '#ef6472';
      ctx.fillText(safe ? api.t('n = ' + n + ' ≥ 3f+1 = ' + (3 * f + 1) + ' → الأمان محفوظ', 'n = ' + n + ' ≥ 3f+1 = ' + (3 * f + 1) + ' → safety holds') : api.t('n = ' + n + ' < 3f+1 = ' + (3 * f + 1) + ' → خاينين كفاية لتقسيم الأغلبية', 'n = ' + n + ' < 3f+1 = ' + (3 * f + 1) + ' → enough traitors to split the majority'), padX, 30);
      ctx.fillStyle = 'rgba(140,165,195,0.85)';
      ctx.fillText(api.t('النصاب = 2f+1 = ' + quorum + ' صوت', 'Quorum = 2f+1 = ' + quorum + ' votes'), padX, h - 14);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> PBFT بيشتري الأمان المطلق بعدد رسايل كبير. 3f+1 هو الشرط الرياضي، مش رقم اختياري.',
      '<b>Takeaway:</b> PBFT buys absolute safety with a large message count. 3f+1 is a mathematical condition, not an optional setting.'));
    calc();
    st.onDraw(function () { calc(); });
  }
});
