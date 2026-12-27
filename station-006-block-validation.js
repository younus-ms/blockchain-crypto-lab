LAB.define({
  id: 'block-validation', num: 6, category: 'foundations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.4-2.9 8.2-7 10-4.1-1.8-7-5.6-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
  title: { ar: 'قواعد قبول البلوك: عقدة ترفض ولا تكمل', en: 'Block rules: a node rejects and moves on' },
  subtitle: { ar: 'التحقق', en: 'Validation' },
  card: { ar: 'فعّل مخالفة واحدة وشوف العقدة بترفض البلوك وبأي سبب. كل القواعد حقيقية من بروتوكول البيتكوين.', en: 'Turn on one violation and watch the node reject the block, with the reason. Every rule here comes from the Bitcoin protocol.' },
  fact: {
    ar: 'العقدة مش بتقبل أي بلوك: لازم البصمة تبقى أقل من الهدف، وجذر ميركل يطابق المعاملات، والوقت يبقى بعد البلوك اللي قبله وقبل ساعتين من الآن، ومكافأة الكوين بيز ما تزيدش عن المسموح، وحجم البلوك ما يعديش الحد، ومفيش معاملة بتصرف عملات مش موجودة أو بتصرف مرتين. أي واحدة تفشل = رفض كامل، ومفيش "قبول جزئي".',
    en: 'A node does not accept any block: the hash must be below the target, the Merkle root must match the transactions, the timestamp must be after the previous block and no more than two hours ahead of the node clock, the coinbase reward must not exceed the allowance, the size must fit the limit, and no transaction may spend coins that do not exist or spend the same coin twice. Any single failure means full rejection; there is no partial acceptance.'
  },
  plain: {
    ar: [
      "العقدة (جهاز بيمسك نسخة من السلسلة ويتحقق منها) مش بتقبل أي بلوك يجيها. عندها قايمة شروط، والبلوك لازم يعدّي كلها: بصمته تبقى أقل من الهدف المطلوب، جذر ميركل اللي جواه يطابق المعاملات اللي معاه فعلًا، وقته يبقى بعد البلوك اللي قبله وقبل ساعتين من وقت العقدة نفسها، مكافأة الكوين بيز (أول معاملة في البلوك اللي بتروح للمعدّن) ما تزيدش عن المسموح، حجمه ما يعديش الحد، مفيش معاملة بتصرف عملة مش موجودة أو بتصرفها مرتين، وكل توقيع في المعاملات صالح. الشرط اللي بيفشل بيوقف الفحص، والبلوك بيترفض كله.",
      "تخيّل فحص العربية في المرور: مش بيقولوا لك «العربية دي عدّت بنسبة 85%». نور واحد مش شغال، أو فرامل ضعيفة، والورقة ما بتطلعش. الاختبار كله كوحدة واحدة، إما تعدّي إما لأ.",
      "في الشاشة سبع قواعد، كل واحدة ليها مفتاح. في الوضع الطبيعي كلها سليمة والعدّاد بيقول «مقبول». أول ما تفعّل مخالفة واحدة، العدّاد بيتحوّل «مرفوض»، والسطر بتاع القاعدة بيتلوّن أحمر، والصندوق اللي تحت بيقول سبب الرفض بالاسم. لو فعّلت أكتر من واحدة، الشاشة بتقولك إن العقدة بتوقف عند أول سبب، عشان تفضل شايف منطق التنفيذ مش كومة أخطاء. العدّاد «مخالفات» بيعدّ اللي إنت فعّلته، والرسم بيرسم صف لكل قاعدة مع نتيجة نجح أو فشل.",
      "الفايدة خارج الدرس إن كلمة «بلوك صالح» مش رأي ولا تصويت: هي قايمة شروط محددة، أي عقدة في العالم بتوصل لنفس النتيجة لو شافت نفس البلوك. وده اللي بيخلي الاتفاق بين ناس ما بيثقوش في بعض ممكن من غير وسيط."
    ],
    en: [
      "A node, meaning a machine that keeps a copy of the chain and checks it, does not accept any block that arrives. It holds a list of conditions and the block has to pass all of them: its digest must fall below the required target, the Merkle root inside it must match the transactions it carries, its timestamp must be later than the previous block and no more than two hours ahead of the node's own clock, the coinbase reward, the first transaction that pays the miner, must not exceed the allowance, the size must stay inside the limit, no transaction may spend a coin that does not exist or spend the same coin twice, and every signature must be valid. The first condition that fails stops the check and the whole block is rejected.",
      "Picture a car going through an official roadworthiness inspection. Nobody tells you the car \"passed 85 percent\". One dead light or one weak brake and the certificate does not print. The test is a single unit, pass or fail.",
      "The screen lists seven rules, each with a switch. Left alone they all hold and the verdict reads accepted. Flip one violation and the verdict turns to rejected, that rule's row goes red, and the box underneath names the reason. Flip more than one and the screen reminds you that a node stops at the first failure, so you keep watching the actual logic rather than a pile of errors. The violations counter tallies what you switched on, and the drawing gives each rule a row marked pass or fail.",
      "What stays with you afterwards is that \"a valid block\" is not an opinion or a vote. It is a definite list of conditions, and any node anywhere reaches the same answer from the same block, which is what lets strangers who trust nobody agree on anything at all."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي كل حاجة سليمة (البلوك مقبول)، بعدين فعّل «معاملة بتصرف مرتين» لوحدها وشوف الرفض.',
    en: '<b>Try this:</b> leave everything valid (the block is accepted), then switch on only "double spend" and watch the rejection.'
  },
  task: { ar: 'خلي العقدة ترفض البلوك بسبب واحد بس، واعرف السبب.', en: 'Make the node reject the block for exactly one reason, and name it.' },
  schematic: false,
  source: { label: 'Bitcoin Developer Guide — Block chain validation rules', url: 'https://developer.bitcoin.org/devguide/validation.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var rules = [
      { id: 'pow', ar: 'البصمة أقل من الهدف', en: 'Hash below target', bad: false },
      { id: 'merkle', ar: 'جذر ميركل مطابق', en: 'Merkle root matches', bad: false },
      { id: 'time', ar: 'الوقت منطقي', en: 'Timestamp sane', bad: false },
      { id: 'reward', ar: 'المكافأة في الحدود', en: 'Reward within limit', bad: false },
      { id: 'size', ar: 'الحجم داخل الحد', en: 'Size within limit', bad: false },
      { id: 'dbl', ar: 'مفيش صرف مزدوج', en: 'No double spend', bad: false },
      { id: 'sig', ar: 'التوقيعات صالحة', en: 'Signatures valid', bad: false }
    ];
    var reason = { pow: { ar: 'البصمة أعلى من الهدف — الشغل غير كافٍ', en: 'Hash above target — insufficient work' },
      merkle: { ar: 'جذر ميركل لا يطابق المعاملات', en: 'Merkle root does not match the transactions' },
      time: { ar: 'وقت البلوك بعيد جدًا عن وقت الشبكة', en: 'Timestamp too far from network time' },
      reward: { ar: 'مكافأة الكوين بيز أكبر من المسموح', en: 'Coinbase reward exceeds the allowance' },
      size: { ar: 'حجم البلوك أكبر من الحد', en: 'Block larger than the limit' },
      dbl: { ar: 'نفس العملة بتتصرف مرتين', en: 'Same coin spent twice' },
      sig: { ar: 'توقيع معاملة غير صالح', en: 'Invalid transaction signature' } };
    var goal = api.goal(api.t('البلوك مقبول حاليًا.', 'The block is currently accepted.'));

    var mState = api.metric({ label: { ar: 'حالة العقدة', en: 'Node verdict' } });
    var mFails = api.metric({ label: { ar: 'مخالفات', en: 'Violations' }, unit: '/ 7' });

    rules.forEach(function (r) {
      api.ui.toggle(api.panel, {
        label: { ar: r.ar, en: r.en }, value: false,
        onLabel: { ar: 'مخالفة', en: 'violated' }, offLabel: { ar: 'سليم', en: 'valid' },
        onchange: function (v) { r.bad = v; render(); }
      });
    });

    function render() {
      var bad = rules.filter(function (r) { return r.bad; });
      mState.set(bad.length ? api.t('مرفوض', 'rejected') : api.t('مقبول', 'accepted'));
      mState.tone(bad.length ? '#ef6472' : '#5bd97a');
      mFails.set(String(bad.length));
      if (bad.length === 1) goal.set(true, api.t('العقدة رفضت البلوك بسبب: ' + reason[bad[0].id].ar, 'Node rejected the block because: ' + reason[bad[0].id].en));
      else if (bad.length === 0) goal.set(false, api.t('البلوك مقبول — فعّل مخالفة واحدة.', 'Block accepted — switch on one violation.'));
      else goal.set(false, api.t('أكثر من مخالفة: العقدة بتوقف عند أول سبب. خليها واحدة.', 'More than one violation: a node stops at the first reason. Keep it to one.'));

      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 24;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(150,175,205,0.9)';
      ctx.fillText(api.t('فحص البلوك عند العقدة', 'Block check at the node'), padX, 20);

      // صفوف القواعد
      var rowH = Math.min(26, (h - 60) / rules.length);
      rules.forEach(function (r, i) {
        var y = 34 + i * rowH;
        ctx.fillStyle = r.bad ? 'rgba(239,100,114,0.14)' : 'rgba(91,217,122,0.08)';
        ctx.fillRect(padX, y, w - padX * 2, rowH - 4);
        ctx.fillStyle = r.bad ? '#ef6472' : '#5bd97a';
        ctx.beginPath(); ctx.arc(padX + 10, y + (rowH - 4) / 2, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(220,232,245,0.95)';
        ctx.font = '500 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillText(api.pick(r), padX + 22, y + (rowH - 4) / 2 + 4);
        ctx.textAlign = 'right';
        ctx.font = '600 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = r.bad ? '#ffb3bc' : 'rgba(140,220,165,0.9)';
        ctx.fillText(r.bad ? api.t('فشل', 'FAIL') : api.t('نجح', 'pass'), w - padX - 8, y + (rowH - 4) / 2 + 4);
        ctx.textAlign = 'left';
      });
      // الحكم
      ctx.textAlign = 'center';
      ctx.font = '700 15px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = bad.length ? '#ef6472' : '#5bd97a';
      var verdict = bad.length ? api.t('البلوك مرفوض', 'BLOCK REJECTED') : api.t('البلوك مقبول', 'BLOCK ACCEPTED');
      ctx.fillText(verdict, w / 2, h - 18);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> القبول شرط كامل مش أغلبية: أي قاعدة واحدة تفشل والبلوك يترفض. وده اللي بيخلي "بلوك صالح" معنى محدد بدقة، مش رأي.',
      '<b>Takeaway:</b> Acceptance is all-or-nothing, not a majority: one failed rule and the block is rejected. That is what makes "a valid block" a precise fact rather than an opinion.'));

    render();
    st.onDraw(function () { render(); });
  }
});
