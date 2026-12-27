LAB.define({
  id: 'reentrancy', num: 48, category: 'evm',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13-6"/><path d="M20 12a8 8 0 0 1-13 6"/><path d="M17 3v4h-4M7 21v-4h4"/></svg>',
  title: { ar: 'إعادة الدخول: عقد بيسرق نفسه', en: 'Reentrancy: a contract that robs itself' },
  subtitle: { ar: 'الهجمات', en: 'Attacks' },
  card: { ar: 'شغّل عقد بنك فيه ثغرة ترتيب (يرسل قبل ما يصفّر) وشوف المهاجم بيسحب أكتر من رصيده.', en: 'Run a bank contract with an ordering bug (sends before zeroing) and watch the attacker withdraw more than its balance.' },
  fact: {
    ar: 'لو العقد بيبعت الأموال قبل ما يحدّث رصيده، فالمستقبِل يقدر يعيد نداء الدالة من جوه الاستقبال (fallback) ويشوف رصيده القديم لسه موجود. الهجوم الشهير: The DAO 2016. الحل: تحقق-غيّر-أرسل (checks-effects-interactions) أو قفل (mutex). الحساب هنا حقيقي: البنك والمهاجم كود EVM فعلي بيتنفّذ، والمهاجم بيسحب فعلًا أكتر من رصيده.',
    en: 'If a contract sends funds before updating the balance, the receiver can re-enter the function from inside its receive hook and still see the old balance. The famous case is The DAO in 2016. The fix is checks-effects-interactions, or a reentrancy guard. The computation here is real: bank and attacker are actual EVM code, and the attacker really withdraws more than its balance.'
  },
  plain: {
    ar: [
      "ثغرة إعادة الدخول مش في التشفير ولا في اللغة: هي في ترتيب الخطوات. عقد «بنك» بيبعت الفلوس للمستخدم قبل ما يصفّر رصيده. المستخدم عقد خبيث، فلما يستلم الفلوس بينفّذ كود (fallback) بينادي دالة السحب تاني — والبنك لسه شايف الرصيد القديم، فبيبعت تاني. الحل معروف: تحقق، غيّر الحالة، بعدين أرسل (checks-effects-interactions)، أو استخدم قفل يمنع الدخول المتكرر.",
      "تخيّلها زي ما تسحب من الصراف الآلي: تسحب الفلوس، وتشيل الكارت قبل ما البنك يخصم من رصيدك، فترجع تسحب تاني والرصيد لسه زي ما هو. الغلط مش في المكنة، في الترتيب.",
      "في الشاشة بنك فيه 4 إيثيريوم، ومهاجم عنده 1 إيثيريوم بس. زر التشغيل بينفّذ النسخة المصابة: البنك بيقرا الرصيد، يبعت، وبعدها يصفّر — والمهاجم بيعيد النداء من جوه الاستلام. العدّادات بتوري رصيد المهاجم ورصيد البنك وعدد مرات السحب. بعدها بدّل المفتاح للنسخة المُصلحة: البنك بيصفّر الأول وبعدين يبعت، فالمهاجم بيسحب مرة واحدة بس والفلوس اللي كان هياخدها زيادة مش موجودة.",
      "الفايدة خارج الدرس إن أخطر الثغرات في العقود من النوع ده: مش رياضيات معقدة، ترتيب بسيط. وThe DAO سنة 2016 خسرت ملايين بسبب نفس الفكرة، وبعدها اتولد معيار «تحقق-غيّر-أرسل» اللي بيتعلّم في كل كورس أمان."
    ],
    en: [
      "A reentrancy bug is not in the cryptography or the language: it is in the order of steps. A bank contract sends funds to the user before zeroing the balance. The user is a malicious contract, so on receiving the funds it runs code, a fallback, that calls withdraw again, and the bank still sees the old balance and sends again. The known fix is check, then change state, then send, or a guard that forbids re-entry.",
      "Think of a cash machine. You withdraw the cash and pull the card before the bank debits your balance, then withdraw again while the balance still reads as before. The fault is not the machine, it is the order.",
      "On screen a bank holds four ether and an attacker holds one. The run button executes the vulnerable version: the bank reads the balance, sends, then zeroes, and the attacker re-enters from inside the receive hook. The counters show the attacker's balance, the bank's balance and the number of withdrawals. Then flip the switch to the fixed version: the bank zeroes first and sends afterwards, the attacker withdraws once, and the extra it would have taken is not there.",
      "Beyond the lesson, the most dangerous contract bugs are of this kind: not complicated mathematics, a simple ordering. The DAO lost millions in 2016 through the same idea, and the check-effects-interactions pattern taught in every security course was born from it."
    ]
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل النسخة المصابة، بعدين النسخة المُصلحة (تصفير قبل الإرسال) وشوف الفرق.',
    en: '<b>Try this:</b> run the vulnerable version, then the fixed one (zero before sending) and compare.'
  },
  task: { ar: 'اسحب أكتر من رصيدك من البنك المصاب.', en: 'Withdraw more than your balance from the vulnerable bank.' },
  schematic: false,
  source: { label: 'Consensys — Reentrancy (Smart Contract Best Practices)', url: 'https://consensys.github.io/smart-contract-best-practices/attacks/reentrancy/' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var B = window.BCL;
    var fixed = false;
    var result = null;
    var goal = api.goal(api.t('شغّل الهجوم.', 'Run the attack.'));
    var mAtt = api.metric({ label: { ar: 'رصيد المهاجم', en: 'Attacker balance' }, unit: 'ETH' });
    var mBank = api.metric({ label: { ar: 'رصيد البنك', en: 'Bank balance' }, unit: 'ETH' });
    var mCalls = api.metric({ label: { ar: 'مرات السحب', en: 'Withdrawals' } });

    api.ui.toggle(api.panel, { label: { ar: 'النسخة المُصلحة (تصفير قبل الإرسال)', en: 'Fixed version (zero before send)' }, value: false,
      onLabel: { ar: 'مُصلحة', en: 'fixed' }, offLabel: { ar: 'مصابة', en: 'vulnerable' },
      onchange: function (v) { fixed = v; run(); } });
    api.ui.button(api.panel, { label: { ar: 'شغّل الهجوم', en: 'Run the attack' }, onclick: function () { run(); } });

    function run() {
      var bankAddr = '0x00000000000000000000000000000000000000ba';
      var atkAddr = '0x00000000000000000000000000000000000000aa';
      var bankCode = fixed
        ? B.EVM.assemble(['PUSH1 0', 'PUSH1 0', 'SSTORE',  // تصفير الأول (الإصلاح)
          'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'SLOAD', 'PUSH20 ' + atkAddr, 'GAS', 'CALL', 'POP', 'STOP'].join('\n'))
        : B.EVM.assemble(['PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'SLOAD', 'PUSH20 ' + atkAddr, 'GAS', 'CALL', 'POP',
          'PUSH1 0', 'PUSH1 0', 'SSTORE', 'STOP'].join('\n'));
      // ملاحظة: النسخة المُصلحة تصفّر ثم تقرأ (صفر) — تبسيط للعرض
      var atkCode = B.EVM.assemble([
        'PUSH1 0', 'SLOAD', 'PUSH1 1', 'ADD', 'DUP1', 'PUSH1 0', 'SSTORE',
        'PUSH1 4', 'SWAP1', 'LT', 'ISZERO', 'PUSH2 @skip', 'JUMPI',
        'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0', 'PUSH1 0',
        'PUSH20 ' + bankAddr, 'GAS', 'CALL', 'POP',
        'JUMPDEST', 'STOP'
      ].join('\n'));
      var state = { accounts: {} };
      state.accounts[bankAddr] = { balance: 4n * 10n ** 18n, storage: { ['0'.repeat(64)]: (1n * 10n ** 18n).toString() }, code: bankCode };
      state.accounts[atkAddr] = { balance: 0n, storage: {}, code: atkCode };
      var res = B.EVM.run({ code: bankCode, gas: 3000000, state: state, address: bankAddr, caller: atkAddr, storage: state.accounts[bankAddr].storage });
      var att = Number(state.accounts[atkAddr].balance) / 1e18;
      var bank = Number(state.accounts[bankAddr].balance) / 1e18;
      var calls = Number(state.accounts[atkAddr].storage['0'.repeat(64)] || 0);
      result = { att: att, bank: bank, calls: calls, ok: res.ok };
      mAtt.set(att.toFixed(2));
      mBank.set(bank.toFixed(2));
      mCalls.set(String(calls));
      if (!fixed && att > 1) goal.set(true, api.t('المهاجم سحب ' + att.toFixed(2) + ' ETH برصيد 1 ETH بس — الثغرة اشتغلت.', 'The attacker withdrew ' + att.toFixed(2) + ' ETH on a 1 ETH balance — the bug worked.'));
      else if (fixed) goal.set(false, api.t('النسخة المُصلحة: التصفير قبل الإرسال منع التكرار.', 'Fixed version: zeroing before the send blocks the repeat.'));
      else goal.set(false, api.t('شغّل الهجوم.', 'Run the attack.'));
      draw();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060b14'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      var padX = 30;
      ctx.textAlign = 'left';
      ctx.font = '600 11px "Noto Kufi Arabic",system-ui,sans-serif';
      ctx.fillStyle = 'rgba(160,185,215,0.95)';
      ctx.fillText(fixed ? api.t('النسخة المُصلحة: تصفير الرصيد ثم الإرسال', 'Fixed version: zero the balance, then send') : api.t('النسخة المصابة: الإرسال ثم التصفير', 'Vulnerable version: send, then zero'), padX, 24);
      var steps = fixed
        ? [api.t('1) الرصيد يتقرأ', '1) read balance'), api.t('2) الرصيد يتصفّر', '2) zero balance'), api.t('3) الإرسال يحصل بمبلغ صفر', '3) send runs with zero')]
        : [api.t('1) الرصيد يتقرأ (1 ETH)', '1) read balance (1 ETH)'), api.t('2) الإرسال (1 ETH) ← هنا يعيد المهاجم النداء', '2) send (1 ETH) ← attacker re-enters here'), api.t('3) التصفير يحصل متأخرًا', '3) zeroing happens late')];
      steps.forEach(function (s, i) {
        var y = 50 + i * 28;
        ctx.fillStyle = 'rgba(12,20,33,0.9)';
        ctx.fillRect(padX, y, w - padX * 2, 22);
        ctx.strokeStyle = fixed ? '#5bd97a' : '#ef6472';
        ctx.strokeRect(padX, y, w - padX * 2, 22);
        ctx.font = '500 10px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = 'rgba(220,232,245,0.95)';
        ctx.fillText(s, padX + 10, y + 15);
      });
      if (result) {
        ctx.font = '700 13px "Noto Kufi Arabic",system-ui,sans-serif';
        ctx.fillStyle = result.att > 1 && !fixed ? '#ef6472' : '#5bd97a';
        ctx.fillText(api.t('المهاجم: ' + result.att.toFixed(2) + ' ETH · البنك: ' + result.bank.toFixed(2) + ' ETH · مرات السحب: ' + result.calls,
          'Attacker: ' + result.att.toFixed(2) + ' ETH · Bank: ' + result.bank.toFixed(2) + ' ETH · withdrawals: ' + result.calls), padX, h - 30);
      }
    }

    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> الثغرة مش في التشفير ولا في لغة العقد: هي في ترتيب الخطوات. حدّث الحالة قبل أي نداء خارجي، أو استخدم قفل.',
      '<b>Takeaway:</b> The bug is not in the cryptography or the language: it is the order of steps. Update state before any external call, or use a guard.'));

    run();
    st.onDraw(function () { draw(); });
  }
});
