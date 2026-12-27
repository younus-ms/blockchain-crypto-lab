LAB.define({
  id: 'honeypot', num: 92, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 9h12l-1.5 11h-9L6 9z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>',
  title: { ar: 'عقد فخ: بيبان مفتوح ومش مفتوح', en: 'Honeypot contract: looks open, is not' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'عقد فيه رصيد و«اسحب» للجميع. نفّذ السحب وشوف الرفض، بعدين شوف الشرط المخفي.', en: 'A contract holds a balance and offers a public withdraw. Run it and watch the revert, then look at the hidden condition.' },
  fact: {
    ar: 'الفخ عقد بيبان إنه بيديك فلوس مجانًا، لكن فيه شرط مخفي بيمنع السحب إلا لصاحبه. الناس بتحوّل له عشان «يسحبوا»، والعقد بيحتفظ بكل حاجة. في الحقيقة ده كود EVM بيتنفّذ: الفحص على العنوان اللي بينادي، ومقارنته بالعنوان المحفوظ في التخزين. الكود هنا حقيقي والنتيجة محسوبة من التنفيذ، مش من وصف.',
    en: 'A honeypot looks like it gives money away, but a hidden condition blocks withdrawal except for its owner. People send funds to "withdraw", and the contract keeps everything. What runs here is actual EVM code: a check on the caller against an address stored in storage. The code is real and the result comes from execution, not from a description.'
  },
  plain: {
    ar: [
      "عقد الفخ بيبان كأنه بيديك فلوس مجانًا: فيه رصيد، وفيه دالة «اسحب» مفتوحة للكل. اللي بيحصل في الحقيقة إن جوه الكود شرط مخفي: بيقارن العنوان اللي بينادي بالعنوان المحفوظ في التخزين، ولو مش هو، بيرجع (revert) والمعاملة بتفشل. الناس بتحوّل فلوس للعقد عشان «يسحبوا»، والعقد بيحتفظ بكل حاجة.",
      "تخيّلها زي باب مكتوب عليه «مفتوح للكل» وفيه سلسلة من جوه: الباب مفتوح فعلًا، بس مقفول بحاجة مش شايفها من بره.",
      "في الشاشة كود EVM حقيقي معروض سطر سطر: CALLER (العنوان اللي بينادي)، وبعدها SLOAD (اقرا العنوان المحفوظ)، ومقارنة، ولو مش متساوي يقفز لـREVERT. المفتاح بيخليك تنادي كصاحب العقد أو كمستخدم عادي، والبرنامج بينفّذ الكود فعلًا وبيقرا النتيجة: كمستخدم، الرفض والغاز المستهلك؛ كصاحب، السحب بينجح. السجل بيوري كل محاولة ونتيجتها، ورصيد العقد بيفضل 5 إيثيريوم في حالة الرفض.",
      "الفايدة خارج الدرس إن «اقرا الكود قبل ما تحوّل» مش نصيحة عامة، هي الفرق بين عقد وعقد. وعقد الفخ مش ثغرة في EVM ولا في Solidity: هو شرط مكتوب، ومخفي عن الواجهة بس."
    ],
    en: [
      "A honeypot contract looks like it gives money away: it holds a balance and offers a withdraw function open to anyone. What actually happens is that the code carries a hidden condition: it compares the calling address with an address stored in storage, and if it is not that address it reverts and the transaction fails. People send funds to the contract in order to \"withdraw\", and the contract keeps everything.",
      "Think of a door labelled open to all with a chain on the inside. The door is genuinely open, it is fastened by something you cannot see from outside.",
      "On screen real EVM code is shown line by line: CALLER to get the calling address, SLOAD to read the stored address, a comparison, and a jump to REVERT if they differ. The switch lets you call as the owner or as an ordinary user, and the program really executes the code and reads the result: as a user, a revert and the gas it consumed; as the owner, the withdrawal succeeds. The log shows every attempt and its outcome, and the contract's balance stays at five ether when the call reverts.",
      "Beyond the lesson, \"read the code before you send\" is not general advice, it is the difference between one contract and another. And a honeypot is not a bug in the EVM or in Solidity: it is a written condition, hidden only from the interface."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب كمستخدم عادي، بعدين اسحب كصاحب العقد وشوف الفرق.',
    en: 'Withdraw as an ordinary user, then as the owner, and compare.'
  },
  task: { ar: 'اكتشف الشرط المخفي اللي بيمنع السحب.', en: 'Find the hidden condition blocking the withdrawal.' },
  schematic: false,
  source: { label: 'Solidity docs — msg.sender, require and revert semantics', url: 'https://docs.soliditylang.org/en/latest/units-and-global-variables.html' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var owner = '0x' + '0'.repeat(38) + '01';
    var user = '0x' + '0'.repeat(38) + 'aa';
    var asOwner = false;
    var goal = api.goal(api.t('جرّب السحب كمستخدم عادي.', 'Try withdrawing as an ordinary user.'));
    var mResult = api.metric({ label: { ar: 'النتيجة', en: 'Result' } });
    var mGas = api.metric({ label: { ar: 'الغاز المستهلك', en: 'Gas used' } });
    var mBal = api.metric({ label: { ar: 'رصيد العقد', en: 'Contract balance' }, unit: 'ETH' });
    var log = [];

    api.ui.toggle(api.panel, { label: { ar: 'تنادي كصاحب العقد', en: 'Call as the owner' }, value: false, onLabel: { ar: 'صاحب', en: 'owner' }, offLabel: { ar: 'مستخدم', en: 'user' }, onchange: function (v) { asOwner = v; run(); } });
    api.ui.button(api.panel, { label: { ar: 'اسحب', en: 'Withdraw' }, onclick: function () { run(); } });

    // عقد حقيقي: بيتحقق من المتصل مقابل العنوان في التخزين، وبيرجع (revert) لو مش هو
    var code = B.EVM.assemble([
      'CALLER',
      'PUSH1 0', 'SLOAD',
      'EQ',
      'ISZERO',
      'PUSH2 @deny', 'JUMPI',
      'PUSH1 1', 'PUSH1 1', 'SSTORE',
      'STOP',
      'deny:',
      'JUMPDEST',
      'PUSH1 0', 'PUSH1 0', 'REVERT'
    ].join('\n'));

    function run() {
      var stg = {};
      stg['0'.repeat(64)] = BigInt(owner).toString();
      var res = B.EVM.run({ code: code, gas: 100000, storage: stg, caller: asOwner ? owner : user, origin: asOwner ? owner : user, address: '0x' + '0'.repeat(38) + 'bb' });
      var ok = res.ok && stg['0'.repeat(63) + '1'] === '1';
      mResult.set(ok ? api.t('نجح السحب', 'withdrew') : api.t('مرفوض', 'reverted'));
      mGas.set(String(res.gasUsed || 0));
      mBal.set(ok ? '0.000' : '5.000');
      var entry = { ok: ok, who: asOwner ? api.t('صاحب', 'owner') : api.t('مستخدم', 'user'), gas: res.gasUsed };
      var prev = log[log.length - 1];
      if (!prev || prev.ok !== entry.ok || prev.who !== entry.who || prev.gas !== entry.gas) log.push(entry);
      if (log.length > 5) log.shift();
      goal.set(!asOwner && !ok, !asOwner && !ok ? api.t('السحب مرفوض للمستخدم: الشرط المخفي شغّال.', 'The user\u2019s withdraw reverted: the hidden condition is active.') : api.t(ok ? 'السحب نجح لصاحب العقد بس.' : 'جرّب السحب كمستخدم.', ok ? 'Only the owner can withdraw.' : 'Try withdrawing as a user.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 28;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('كود العقد (EVM حقيقي)', 'Contract code (real EVM)'), padX, 24);
      var lines = ['CALLER', 'PUSH1 0 / SLOAD   ; العنوان المحفوظ', 'EQ / ISZERO', 'JUMPI deny', 'SSTORE 1 = 1  ; سحب', 'deny: REVERT'];
      lines.forEach(function (l, i) {
        var y = 40 + i * 22;
        ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = 'left';
        ctx.font = '500 10px ui-monospace,Menlo,monospace';
        ctx.fillStyle = i === 5 ? 'rgba(239,100,114,0.9)' : 'rgba(200,220,240,0.9)';
        ctx.fillText(l, padX, y + 12);
        ctx.restore();
      });
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(api.t('سجل المحاولات', 'Attempt log'), padX, 190);
      log.forEach(function (l, i) {
        var y = 200 + i * 26;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 20);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = l.ok ? '#9be8b4' : '#ef6472';
        ctx.fillText((l.ok ? api.t('نجح', 'ok') : api.t('رفض', 'revert')) + ' — ' + l.who + ' · ' + l.gas + ' gas', padX + 10, y + 14);
      });
      ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(140,165,195,0.88)';
      ctx.fillText(api.t('الشرط المخفي: مقارنة CALLER بعنوان في التخزين. مفيش في الواجهة أي ذكر ليه.', 'The hidden condition compares CALLER to an address in storage. Nothing in the interface mentions it.'), padX, h - 16);
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> أي عقد بيعدك بفلوس لازم تقرأ كوده، مش واجهته. الفخ مش ثغرة في EVM: هو شرط مكتوب ومخفي.',
      '<b>Takeaway:</b> Any contract promising money must be read as code, not as an interface. A honeypot is not an EVM bug: it is a written, hidden condition.'));
    run();
    st.onDraw(function () { run(); });
  }
});
