LAB.define({
  id: 'governance-flashloan', num: 60, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/></svg>',
  title: { ar: 'الحوكمة: تصويت بقرض وميض', en: 'Governance: voting with a flash loan' },
  subtitle: { ar: 'الاقتصاد', en: 'Economics' },
  card: { ar: 'مقترح بيمرّ بنسبة نصاب 4%. المهاجم مش مالك ولا توكن: استلفهم لحظة التصويت.', en: 'A proposal passes at a 4% quorum. The attacker owns no tokens: they borrow them for the moment of the vote.' },
  fact: {
    ar: 'كتير من بروتوكولات الحوكمة بتوزن الصوت بعدد التوكنات وقت التصويت. لو مفيش قفل زمني ولا لقطة (snapshot) قبل التصويت، أي حد يقدر يستلف توكنات بقرض وميض، يصوّت، يرجّع التوكنات، ويدفع رسم صغير بس. الحماية: لقطة رصيد قبل التصويت بفترة، أو قفل التوكنات مدة التصويت، أو تنفيذ مؤجل (timelock) بيدي فرصة للاعتراض. الحساب هنا حقيقي: 100 مليون توكن، نصاب 4%، رسم قرض 0.09%.',
    en: 'Many governance protocols weight votes by token balance at the moment of voting. Without a snapshot taken before the vote and without a timelock, anyone can borrow tokens in a flash loan, vote, return them, and pay only a small fee. Defences: a balance snapshot taken well before the vote, locking tokens for the voting period, or a timelock that leaves room to object. The computation here is real: 100 million tokens, a 4% quorum, a 0.09% loan fee.'
  },
  plain: {
    ar: [
      "في حوكمة البروتوكولات، التصويت غالبًا بيبقى بعدد التوكنات: توكن واحد = صوت واحد. لو مفيش قفل زمني ولا «لقطة» للرصيد قبل التصويت، فالصوت بيتوقف على الرصيد لحظة التصويت. ومع القروض الوميضة، أي حد يقدر يستلف ملايين التوكنات للحظة، يصوّت، ويرجّعها، ويدفع رسم صغير جدًا — ويبقى غيّر البروتوكول بفلوس أقل من سعر عربية.",
      "تخيّلها زي ما تستأجر أسهم شركة ليوم الجمعية العمومية وتصوّت بيها، وبعدها ترجّعها لصاحبها. الشركة ما تعرفش إنك مش المالك الحقيقي، لأنها بتعدّ الأسهم في يوم التصويت، مش في يوم الشراء.",
      "في الشاشة 100 مليون توكن، والنصاب 4% يعني 4 مليون صوت. المنزلق بيحدد التوكنات اللي المهاجم بيستلفها (5 مليون افتراضيًا)، ورسم القرض 0.09%، يعني 4,500 دولار بس. البرنامج بيحسب الأصوات والتكلفة والنتيجة. لو فعّلت «لقطة رصيد قبل التصويت»، الأصوات المستلفة مش بتتحسب، والتكلفة بقت شراء التوكنات الحقيقي والاحتفاظ بيها — 5 مليون دولار بدل 4,500. الرسم بيوري الأصوات مقابل النصاب، والتكلفة سطر سطر.",
      "الفايدة خارج الدرس إن الحوكمة مش لعبة: أي بروتوكول بيوزن الصوت بالرصيد لازم يربطه بوقت. واللقطة الزمنية والقفل والتأجيل (timelock) مش تعقيد زيادة، هي الفرق بين تصويت بيمثل المالكين وتصويت بيتم بفلوس مستعارة."
    ],
    en: [
      "In protocol governance, voting usually follows token weight: one token, one vote. Without a lock period and without a snapshot of balances taken before the vote, voting power depends on the balance at the moment of voting. With flash loans, anyone can borrow millions of tokens for an instant, vote, return them and pay a tiny fee, changing the protocol for less than the price of a car.",
      "Think of borrowing shares in a company for the day of the annual meeting, voting with them and handing them back. The company does not know you are not the real owner, because it counts shares on the day of the vote rather than the day of purchase.",
      "On screen there are a hundred million tokens and the quorum is four percent, so four million votes. The slider sets how many tokens the attacker borrows, five million by default, and the loan fee is 0.09 percent, which is four thousand five hundred dollars. The program computes the votes, the cost and the result. Turn on \"balance snapshot before the vote\" and borrowed tokens stop counting, so the cost becomes actually buying and holding them: five million dollars instead of four and a half thousand. The drawing shows the votes against the quorum and the cost line by line.",
      "Beyond the lesson, governance is not a game. Any protocol weighting votes by balance must tie that weight to time. A snapshot, a lock and a timelock are not extra complexity; they are the difference between a vote that represents owners and a vote bought with borrowed money."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل التصويت بقرض وميض، بعدين فعّل اللقطة الزمنية وشوف التكلفة بتتغيّر إزاي.',
    en: 'Run the flash-loan vote, then turn on the snapshot and see how the cost changes.'
  },
  task: { ar: 'مرّر مقترح بحق تصويت مش ملكك.', en: 'Pass a proposal with voting power you do not own.' },
  schematic: false,
  source: { label: 'Compound governance docs — proposal threshold and quorum', url: 'https://docs.compound.finance/v2/governance/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var supply = 100000000, quorumPct = 0.04, tokenPrice = 1, feePct = 0.0009;
    var snapshot = false;
    var goal = api.goal(api.t('مرّر المقترح.', 'Pass the proposal.'));
    var mVotes = api.metric({ label: { ar: 'أصوات المؤيد', en: 'Yes votes' }, unit: 'TKN' });
    var mCost = api.metric({ label: { ar: 'تكلفة الهجوم', en: 'Attack cost' }, unit: '$' });
    var mRes = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });

    api.ui.slider(api.panel, { label: { ar: 'توكنات القرض الوميض', en: 'Flash-borrowed tokens' }, min: 1000000, max: 20000000, step: 500000, value: 5000000, format: function (v) { return (v / 1e6).toFixed(1) + 'M'; }, oninput: function (v) { borrowed = v; run(); } });
    var borrowed = 5000000;
    api.ui.toggle(api.panel, { label: { ar: 'لقطة رصيد قبل التصويت', en: 'Balance snapshot before the vote' }, value: false, onLabel: { ar: 'لقطة', en: 'snapshot' }, offLabel: { ar: 'بدون', en: 'none' }, onchange: function (v) { snapshot = v; run(); } });
    api.ui.button(api.panel, { label: { ar: 'شغّل التصويت', en: 'Run the vote' }, onclick: function () { run(); } });

    function run() {
      var quorum = supply * quorumPct;
      // مع اللقطة: التوكنات المستلفة مش محسوبة، فالمهاجم لازم يشتريها ويحتفظ بيها
      var votes = snapshot ? 0 : borrowed;
      var fee = borrowed * tokenPrice * feePct;
      var cost = snapshot ? borrowed * tokenPrice : fee;
      var passed = votes >= quorum;
      mVotes.set(Math.round(votes).toLocaleString('en-US'));
      mCost.set('$' + Math.round(cost).toLocaleString('en-US'));
      mRes.set(passed ? api.t('المقترح مرّ', 'proposal passed') : api.t('فشل النصاب', 'quorum failed'));
      goal.set(passed, passed
        ? api.t('مرّ بأصوات مستلفة بتكلفة $' + Math.round(cost).toLocaleString('en-US') + ' بس.', 'Passed with borrowed votes for only $' + Math.round(cost).toLocaleString('en-US') + '.')
        : api.t(snapshot ? 'اللقطة منعت الأصوات المستلفة: التكلفة بقت شراء حقيقي بـ $' + Math.round(cost).toLocaleString('en-US') + '.' : 'النصاب ' + Math.round(quorum).toLocaleString('en-US') + ' صوت: زوّد القرض.', snapshot ? 'The snapshot ignored borrowed tokens: the real cost is $' + Math.round(cost).toLocaleString('en-US') + ' to buy them.' : 'Quorum is ' + Math.round(quorum).toLocaleString('en-US') + ' votes: borrow more.'));
      draw(quorum, votes, cost);
    }

    function draw(quorum, votes, cost) {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('عدّ الأصوات مقابل النصاب', 'Vote count against quorum'), padX, 24);
      var barW = w - padX * 2 - 120, barX = padX, barY = 48, barH = 26;
      var maxV = Math.max(quorum * 2, votes * 1.15, 1);
      // شريط النصاب
      ctx.fillStyle = 'rgba(120,150,185,0.25)';
      ctx.fillRect(barX, barY, barW, barH);
      ctx.fillStyle = votes >= quorum ? 'rgba(91,217,122,0.75)' : 'rgba(239,100,114,0.7)';
      ctx.fillRect(barX, barY, barW * Math.min(1, votes / maxV), barH);
      ctx.strokeStyle = 'rgba(255,206,120,0.95)';
      ctx.beginPath(); ctx.moveTo(barX + barW * (quorum / maxV), barY - 6); ctx.lineTo(barX + barW * (quorum / maxV), barY + barH + 6); ctx.stroke();
      ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(255,206,120,0.95)';
      ctx.fillText(api.t('النصاب ' + Math.round(quorum).toLocaleString('en-US'), 'quorum ' + Math.round(quorum).toLocaleString('en-US')), barX + barW * (quorum / maxV) + 6, barY - 10);
      ctx.font = '600 11px ui-monospace,monospace';
      ctx.fillStyle = '#cfe0f5';
      ctx.fillText('\u202A' + Math.round(votes).toLocaleString('en-US') + ' votes', barX, barY + barH + 28);
      // صفوف التكلفة
      var rows = [
        [api.t('رسم القرض الوميض (0.09%)', 'Flash loan fee (0.09%)'), '$' + Math.round(borrowed * tokenPrice * feePct).toLocaleString('en-US')],
        [api.t('شراء التوكنات والاحتفاظ بيها (لو فيه لقطة)', 'Buying and holding the tokens (with snapshot)'), '$' + Math.round(borrowed * tokenPrice).toLocaleString('en-US')],
        [api.t('التكلفة الفعلية للهجوم', 'Actual attack cost'), '$' + Math.round(cost).toLocaleString('en-US')]
      ];
      rows.forEach(function (r, i) {
        var y = barY + barH + 48 + i * 30;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 24);
        ctx.strokeStyle = 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 24);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(190,210,235,0.92)';
        ctx.fillText(r[0], padX + 10, y + 16);
        ctx.font = '600 10.5px ui-monospace,monospace';
        ctx.fillStyle = i === 2 ? (snapshot ? '#ffce78' : '#ef6472') : '#cfe0f5';
        ctx.fillText('\u202A' + r[1], w - padX - 130, y + 16);
      });
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> حق التصويت لازم يبقى مربوط بوقت: لقطة قبل التصويت أو قفل مدة التصويت. غير كده الصوت بيتأجّر برخص.',
      '<b>Takeaway:</b> Voting power has to be tied to time: a snapshot before the vote, or a lock for the voting period. Otherwise votes can be rented cheaply.'));
    run();
    st.onDraw(function () { run(); });
  }
});
