LAB.define({
  id: 'nullifier', num: 85, category: 'economics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M6 18L18 6"/></svg>',
  title: { ar: 'النوليفاير: منع الصرف المزدوج من غير كشف الهوية', en: 'Nullifier: stopping double spends without revealing identity' },
  subtitle: { ar: 'الخصوصية', en: 'Privacy' },
  card: { ar: 'في نظام مخفي، العقد مش شايف مين بيصرف. النوليفاير رقم مشتق من السر بيمنع الصرف مرتين.', en: 'In a shielded system the contract does not see who is spending. A nullifier derived from the secret blocks the second spend.' },
  fact: {
    ar: 'العملة المخفية بتتحفظ كالتزام (commitment) في شجرة. لما تصرفها، بتكشف نوليفاير = H(سر العملة) بس، وبتثبت بمسار ميركل إن الالتزام موجود. العقد بيسجّل النوليفاير في مجموعة؛ لو ظهر تاني، الصرف مرفوض. مفيش ربط بين النوليفاير والالتزام، فمحدش يعرف مين صرف. الحساب هنا حقيقي: SHA-256 على سر حقيقي، والمجموعة بتمنع التكرار.',
    en: 'A shielded coin is stored as a commitment in a tree. To spend it you reveal only a nullifier = H(coin secret), and prove with a Merkle path that the commitment exists. The contract records the nullifier in a set; if it appears again the spend is rejected. Nothing links the nullifier to the commitment, so nobody learns who spent. The computation here is real: SHA-256 over a real secret, and the set blocks repeats.'
  },
  plain: {
    ar: [
      "في نظام مخفي (زي Zcash)، العقد مش شايف مين بيصرف ولا كام، لأن العملة محفوظة كالتزام (commitment) جوه شجرة، والصرف بيتم بإثبات إن الالتزام موجود. المشكلة: إزاي نمنع إن نفس العملة تتصرف مرتين من غير ما نعرف مين صاحبها؟ الحل: «النوليفاير»، وهو رقم مشتق من سر العملة (هاش للسر)، بيتكشف وقت الصرف، والعقد بيسجّله في مجموعة. لو ظهر تاني، الصرف مرفوض.",
      "تخيّلها زي كوبون صرف بيستخدم مرة واحدة: رقم الكوبون بيتسجل لما تستخدمه، فلو حد جاب نفس الرقم تاني الكاشير بيرفض — من غير ما يحتاج يعرف مين اللي جابه.",
      "في الشاشة 3 عملات، كل واحدة ليها سر والتزام ونوليفاير محسوبين بـSHA-256 حقيقي. بتختار عملة وتضغط «اصرف». أول صرف بيعدّي والنوليفاير بيتسجّل. تاني صرف لنفس العملة بيترفض برسالة «النوليفاير اتسجّل قبل كده». صرف عملة تانية بيعدّي عادي. العدّادات بتوري عدد المحاولات وعدد النوليفايرات المسجّلة، والسجل بيوري حالة كل عملة.",
      "الفايدة خارج الدرس إن ده يوضّح إن الخصوصية مش «شيل كل المعلومات»: لازم تحتفظ بحاجة صغيرة تمنع التكرار. الاختيار الهندسي إن الرقم ده يبقى مشتق من السر بحيث ما يبانش أي رابط بينه وبين الالتزام اللي في الشجرة."
    ],
    en: [
      "In a shielded system such as Zcash the contract does not see who is spending or how much, because the coin is stored as a commitment inside a tree and the spend happens through a proof that the commitment exists. The question is how to stop the same coin being spent twice when nobody knows who owns it. The answer is the nullifier, a number derived from the coin's secret, a hash of it, revealed at spend time and recorded by the contract in a set. If it appears again, the spend is rejected.",
      "Think of a single-use voucher. Its number is recorded when you redeem it, so a second person presenting the same number is refused, and the cashier never needed to know who it belonged to.",
      "On screen there are three coins, each with a secret, a commitment and a nullifier computed with real SHA-256. You pick a coin and press spend. The first spend passes and the nullifier is recorded. A second spend of the same coin is rejected as already spent. Spending a different coin passes as normal. The counters show attempts and recorded nullifiers, and the log shows each coin's state.",
      "Beyond the lesson this shows that privacy is not \"remove all the information\": something small has to be kept to prevent repetition. The engineering choice is that this tag is derived from the secret, so that no link is visible between it and the commitment in the tree."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اصرف العملة مرتين وشوف المرة التانية بترفض، بعدين اصرف عملة تانية.',
    en: 'Spend the coin twice and watch the second spend fail, then spend a different coin.'
  },
  task: { ar: 'امنع الصرف المزدوج من غير ما تكشف مين صرف.', en: 'Block the double spend without revealing who spent.' },
  schematic: false,
  source: { label: 'Zcash protocol specification — notes and nullifiers', url: 'https://zips.z.cash/protocol/protocol.pdf' },

  init: function (api) {
    var st = api.stage({ ratio: 0.44 });
    var B = window.BCL;
    var notes = [
      { id: 1, secret: 'alice-secret-1', value: 5 },
      { id: 2, secret: 'bob-secret-1', value: 3 },
      { id: 3, secret: 'carol-secret-1', value: 8 }
    ];
    notes.forEach(function (n) { n.commit = B.sha256hex(B.utf8(n.secret + '|' + n.value)); n.nullifier = B.sha256hex(B.utf8('nf|' + n.secret)); });
    var spent = {};
    var goal = api.goal(api.t('جرّب صرف مزدوج.', 'Try a double spend.'));
    var mTries = api.metric({ label: { ar: 'محاولات', en: 'Attempts' } });
    var mVerdict = api.metric({ label: { ar: 'آخر محاولة', en: 'Last attempt' } });
    var mSet = api.metric({ label: { ar: 'نوليفايرات مسجّلة', en: 'Nullifiers spent' } });
    var last = null, tries = 0;

    api.ui.segmented(api.panel, { label: { ar: 'العملة', en: 'Coin' }, value: 1, options: notes.map(function (n) { return { value: n.id, label: { ar: 'عملة ' + n.id, en: 'coin ' + n.id } }; }), onchange: function (v) { pick = Number(v); } });
    var pick = 1;
    api.ui.button(api.panel, { label: { ar: 'اصرف', en: 'Spend' }, onclick: function () { spend(); } });
    api.ui.button(api.panel, { label: { ar: 'ابدأ من جديد', en: 'Reset' }, onclick: function () { spent = {}; tries = 0; last = null; mTries.set('0'); mVerdict.set(api.t('لسه', 'idle')); mSet.set('0'); goal.set(false, api.t('جرّب صرف مزدوج.', 'Try a double spend.')); draw(); } });

    function spend() {
      var note = notes[pick - 1];
      tries++;
      if (spent[note.nullifier]) { last = { ok: false, note: note, reason: api.t('مرفوض: النوليفاير اتسجّل قبل كده', 'rejected: nullifier already spent') }; }
      else { spent[note.nullifier] = true; last = { ok: true, note: note, reason: api.t('تم الصرف', 'spent') }; }
      mTries.set(String(tries));
      mVerdict.set(last.ok ? api.t('نجح', 'ok') : api.t('رفض', 'reverted'));
      mSet.set(String(Object.keys(spent).length));
      var doubled = tries > Object.keys(spent).length;
      goal.set(doubled, doubled ? api.t('محاولة صرف مزدوج اتمنعت من غير ما يبان مين صرف.', 'A double spend was blocked without revealing who spent.') : api.t('جرّب تصرف نفس العملة تاني.', 'Try spending the same coin again.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('العملات والالتزامات', 'Coins and commitments'), padX, 24);
      notes.forEach(function (n, i) {
        var y = 44 + i * 44;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 36);
        ctx.strokeStyle = spent[n.nullifier] ? 'rgba(255,206,120,0.55)' : 'rgba(120,150,185,0.3)';
        ctx.strokeRect(padX, y, w - padX * 2, 36);
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 9.5px ui-monospace,monospace';
        ctx.fillStyle = 'rgba(200,220,240,0.92)';
        ctx.fillText('coin ' + n.id + '  commit ' + n.commit.slice(0, 14) + '…  nf ' + n.nullifier.slice(0, 14) + '…', padX + 10, y + 16);
        ctx.restore();
        ctx.font = '500 9.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = spent[n.nullifier] ? '#ffce78' : 'rgba(140,165,195,0.85)';
        ctx.fillText(spent[n.nullifier] ? api.t('مصروفة', 'spent') : api.t('متاحة', 'unspent'), padX + 10, y + 30);
      });
      if (last) {
        ctx.font = '600 10.5px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = last.ok ? '#5bd97a' : '#ef6472';
        ctx.fillText(last.reason, padX, h - 40);
      }
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('مفيش أي رابط ظاهر بين الالتزام والنوليفاير: ده اللي بيخلي الصرف مخفي.', 'Nothing visible links the commitment to the nullifier: that is what keeps the spend private.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> منع الصرف المزدوج محتاج رقم فريد لكل عملة. في النظام المخفي، الرقم ده مشتق من السر ومفصول عن الالتزام.',
      '<b>Takeaway:</b> Blocking double spends needs a unique tag per coin. In a shielded system that tag is derived from the secret and unlinked from the commitment.'));
    mTries.set('0'); mVerdict.set(api.t('لسه', 'idle')); mSet.set('0');
    draw();
    st.onDraw(function () { draw(); });
  }
});
